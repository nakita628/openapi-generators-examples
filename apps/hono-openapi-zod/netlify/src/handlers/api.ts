import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(z.array(EnvVarSchema)) } },
      },
      default: ErrorResponse,
    },
    description:
      "Returns all environment variables for a site. This convenience method behaves the same as `getEnvVars` but doesn't require an `account_id` as input.",
  }),
  validator('param', z.object({ site_id: z.string() })),
  validator(
    'query',
    z.object({
      context_name: z
        .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'])
        .exactOptional(),
      scope: z.enum(['builds', 'functions', 'runtime', 'post_processing']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
