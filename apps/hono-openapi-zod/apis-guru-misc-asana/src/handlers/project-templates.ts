import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(
                z.object({ data: z.array(ProjectTemplateCompactSchema).exactOptional() }),
              ),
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
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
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
              schema: resolver(z.object({ data: ProjectTemplateResponseSchema.exactOptional() })),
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
    validator('param', z.object({ project_template_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ data: JobCompactSchema.exactOptional() })),
            },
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
    validator('param', z.object({ project_template_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({ data: ProjectTemplateInstantiateProjectRequestSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
