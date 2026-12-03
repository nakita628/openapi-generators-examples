import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EnvVarSchema, ErrorResponse } from '../components'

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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema))),
          },
        },
      },
      default: ErrorResponse,
    },
    description:
      "Returns all environment variables for a site. This convenience method behaves the same as `getEnvVars` but doesn't require an `account_id` as input.",
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        context_name: Schema.optionalKey(
          Schema.Literals([
            'all',
            'dev',
            'dev-server',
            'branch-deploy',
            'deploy-preview',
            'production',
          ]),
        ),
        scope: Schema.optionalKey(
          Schema.Literals(['builds', 'functions', 'runtime', 'post_processing']),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
