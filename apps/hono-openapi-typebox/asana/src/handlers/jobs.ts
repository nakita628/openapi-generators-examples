import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JobCompactSchema,
  BadRequestResponse,
  UnauthorizedResponse,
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
    security: [{ personalAccessToken: [] }, { oauth2: ['jobs:read'] }],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ job_gid: Type.String() }))),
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
  (c) => { throw new Error('Not implemented') },
)
