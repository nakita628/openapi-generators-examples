import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  JobCompactSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const jobsHandler = new Hono().get(
  '/jobs/:job_gid',
  describeRoute({
    summary: 'Get a job by id',
    description:
      '<b>Required scope: </b><code>jobs:read</code>\n\nReturns the full record for a job.',
    tags: ['Jobs'],
    operationId: 'getJob',
    responses: {
      '200': {
        description: 'Successfully retrieved Job.',
        content: { 'application/json': { schema: resolver(type({ 'data?': JobCompactSchema })) } },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: ['jobs:read'] }],
  }),
  validator('param', type({ job_gid: 'string' })),
  validator(
    'query',
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
