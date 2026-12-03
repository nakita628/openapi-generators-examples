import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateResponseSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const projectTemplatesHandler = new Hono()
  .get(
    '/project_templates/:project_template_gid',
    describeRoute({
      summary: 'Get a project template',
      description:
        '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the complete project template record for a single project template.',
      tags: ['Project templates'],
      operationId: 'getProjectTemplate',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested project template.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(ProjectTemplateResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['project_templates:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_template_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('color'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('public'),
                Type.Literal('requested_dates'),
                Type.Literal('requested_dates.description'),
                Type.Literal('requested_dates.name'),
                Type.Literal('requested_roles'),
                Type.Literal('requested_roles.name'),
                Type.Literal('team'),
                Type.Literal('team.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project_templates/:project_template_gid',
    describeRoute({
      summary: 'Delete a project template',
      description:
        'A specific, existing project template can be deleted by making a DELETE request on the URL for that project template.\n\nReturns an empty data record.',
      tags: ['Project templates'],
      operationId: 'deleteProjectTemplate',
      responses: {
        '200': {
          description: 'Successfully deleted the specified project template.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_template_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project_templates',
    describeRoute({
      summary: 'Get multiple project templates',
      description:
        '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the compact project template records for all project templates in the given team or workspace.',
      tags: ['Project templates'],
      operationId: 'getProjectTemplates',
      responses: {
        '200': {
          description:
            "Successfully retrieved the requested team's or workspace's project templates.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(ProjectTemplateCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['project_templates:read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          workspace: Type.Optional(Type.String()),
          team: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('color'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('owner'),
                Type.Literal('path'),
                Type.Literal('public'),
                Type.Literal('requested_dates'),
                Type.Literal('requested_dates.description'),
                Type.Literal('requested_dates.name'),
                Type.Literal('requested_roles'),
                Type.Literal('requested_roles.name'),
                Type.Literal('team'),
                Type.Literal('team.name'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project_templates/:project_template_gid/instantiateProject',
    describeRoute({
      summary: 'Instantiate a project from a project template',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously handle the project instantiation.\n\nTo form this request, it is recommended to first make a request to [get a project template](/reference/getprojecttemplate). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.\n\n_Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/reference/workspaces) parameter._',
      tags: ['Project templates'],
      operationId: 'instantiateProject',
      responses: {
        '201': {
          description: 'Successfully created the job to handle project instantiation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(JobCompactSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_template_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('dates_rollup_progress'),
                Type.Literal('dates_rollup_progress.total_tasks'),
                Type.Literal('dates_rollup_progress.updated_tasks'),
                Type.Literal('new_graph_export'),
                Type.Literal('new_graph_export.completed_at'),
                Type.Literal('new_graph_export.created_at'),
                Type.Literal('new_graph_export.download_url'),
                Type.Literal('new_portfolio'),
                Type.Literal('new_portfolio.name'),
                Type.Literal('new_portfolio.resource_subtype'),
                Type.Literal('new_project'),
                Type.Literal('new_project.name'),
                Type.Literal('new_project.resource_subtype'),
                Type.Literal('new_project_template'),
                Type.Literal('new_project_template.name'),
                Type.Literal('new_resource_export'),
                Type.Literal('new_resource_export.completed_at'),
                Type.Literal('new_resource_export.created_at'),
                Type.Literal('new_resource_export.download_url'),
                Type.Literal('new_task'),
                Type.Literal('new_task.created_by'),
                Type.Literal('new_task.name'),
                Type.Literal('new_task.resource_subtype'),
                Type.Literal('resource_subtype'),
                Type.Literal('status'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(ProjectTemplateInstantiateProjectRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
