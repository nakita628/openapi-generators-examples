import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type(EnvVarSchema).array()) } },
      },
      default: ErrorResponse,
    },
    description:
      "Returns all environment variables for a site. This convenience method behaves the same as `getEnvVars` but doesn't require an `account_id` as input.",
  }),
  validator('param', type({ site_id: 'string' })),
  validator(
    'query',
    type({
      'context_name?':
        "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production'",
      'scope?': "'builds' | 'functions' | 'runtime' | 'post_processing'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
