import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EnvVarSchema, ErrorResponse } from '../components'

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

export const apiHandler = new Hono().get(
  '/api/v1/sites/:site_id/env',
  describeRoute({
    tags: ['environmentVariables'],
    operationId: 'getSiteEnvVars',
    summary: 'List environment variables for a site',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EnvVarSchema))) },
        },
      },
      default: ErrorResponse,
    },
    description:
      "Returns all environment variables for a site. This convenience method behaves the same as `getEnvVars` but doesn't require an `account_id` as input.",
  }),
  validator('param', toStandardSchemaV1(Type.Object({ site_id: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        context_name: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('dev'),
            Type.Literal('dev-server'),
            Type.Literal('branch-deploy'),
            Type.Literal('deploy-preview'),
            Type.Literal('production'),
          ]),
        ),
        scope: Type.Optional(
          Type.Union([
            Type.Literal('builds'),
            Type.Literal('functions'),
            Type.Literal('runtime'),
            Type.Literal('post_processing'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
