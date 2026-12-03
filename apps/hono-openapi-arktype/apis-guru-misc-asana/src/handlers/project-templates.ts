import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  JobCompactSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const projectTemplatesHandler = new Hono()
  .get(
    '/project_templates',
    describeRoute({
      description:
        'Returns the compact project template records for all project templates in the given team or workspace.',
      operationId: 'getProjectTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(ProjectTemplateCompactSchema).array() })),
            },
          },
          description:
            "Successfully retrieved the requested team's or workspace's project templates.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get multiple project templates',
      tags: ['Project templates'],
    }),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workspace?': 'string',
        'team?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project_templates/:project_template_gid',
    describeRoute({
      description: 'Returns the complete project template record for a single project template.',
      operationId: 'getProjectTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': ProjectTemplateResponseSchema })),
            },
          },
          description: 'Successfully retrieved the requested project template.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a project template',
      tags: ['Project templates'],
    }),
    validator('param', type({ project_template_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project_templates/:project_template_gid/instantiateProject',
    describeRoute({
      description:
        'Creates and returns a job that will asynchronously handle the project instantiation.\n\nTo form this request, it is recommended to first make a request to [get a project template](/docs/get-a-project-template). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.\n\n_Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/docs/workspace) parameter._',
      operationId: 'instantiateProject',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': JobCompactSchema })) },
          },
          description: 'Successfully created the job to handle project instantiation.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Instantiate a project from a project template',
      tags: ['Project templates'],
    }),
    validator('param', type({ project_template_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', type({ 'data?': ProjectTemplateInstantiateProjectRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
