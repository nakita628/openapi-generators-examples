import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ProjectMembershipResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const projectMembershipsHandler = new Hono().get(
  '/project_memberships/:project_membership_gid',
  describeRoute({
    description: 'Returns the complete project record for a single project membership.',
    operationId: 'getProjectMembership',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'data?': ProjectMembershipResponseSchema })),
          },
        },
        description: 'Successfully retrieved the requested project membership.',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Get a project membership',
    tags: ['Project memberships'],
  }),
  validator('param', type({ project_membership_gid: 'string' })),
  validator(
    'query',
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
