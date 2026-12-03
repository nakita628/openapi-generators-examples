import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  TaskTemplateCompactSchema,
  TaskTemplateResponseSchema,
  TaskTemplateInstantiateTaskRequestSchema,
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

export const taskTemplatesHandler = new Hono()
  .get(
    '/task_templates',
    describeRoute({
      summary: 'Get multiple task templates',
      description:
        '<b>Required scope: </b><code>task_templates:read</code>\n\nReturns the compact task template records for some filtered set of task templates. You must specify a `project`',
      tags: ['Task templates'],
      operationId: 'getTaskTemplates',
      responses: {
        '200': {
          description: 'Successfully retrieved requested task templates',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TaskTemplateCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['task_templates:read'] }],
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
          project: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('project'),
                Type.Literal('template'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_templates/:task_template_gid',
    describeRoute({
      summary: 'Get a task template',
      description:
        '<b>Required scope: </b><code>task_templates:read</code>\n\nReturns the complete task template record for a single task template.',
      tags: ['Task templates'],
      operationId: 'getTaskTemplate',
      responses: {
        '200': {
          description: 'Successfully retrieved requested task template',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(TaskTemplateResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['task_templates:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_template_gid: Type.String() }))),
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
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('name'),
                Type.Literal('project'),
                Type.Literal('template'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task_templates/:task_template_gid',
    describeRoute({
      summary: 'Delete a task template',
      description:
        'A specific, existing task template can be deleted by making a DELETE request on the URL for that task template. Returns an empty data record.',
      tags: ['Task templates'],
      operationId: 'deleteTaskTemplate',
      responses: {
        '200': {
          description: 'Successfully deleted the specified task template.',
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
    validator('param', toStandardSchemaV1(Type.Object({ task_template_gid: Type.String() }))),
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
  .post(
    '/task_templates/:task_template_gid/instantiateTask',
    describeRoute({
      summary: 'Instantiate a task from a task template',
      description:
        'Creates and returns a job that will asynchronously handle the task instantiation.',
      tags: ['Task templates'],
      operationId: 'instantiateTask',
      responses: {
        '201': {
          description: 'Successfully created the job to handle task instantiation.',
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_template_gid: Type.String() }))),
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
        Type.Object({ data: Type.Optional(TaskTemplateInstantiateTaskRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
