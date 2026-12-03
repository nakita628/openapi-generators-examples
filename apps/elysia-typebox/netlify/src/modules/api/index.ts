import { Elysia } from 'elysia'
import {
  EnvVarSchema,
  EnvVarUserSchema,
  EnvVarValueSchema,
  ErrorSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    EnvVar: EnvVarSchema,
    EnvVarUser: EnvVarUserSchema,
    EnvVarValue: EnvVarValueSchema,
    Error: ErrorSchema,
  })
  .get('/api/v1/sites/:site_id/env', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteEnvVarsParams,
    query: ApiModel.getSiteEnvVarsQuery,
    response: { 200: ApiModel.getSiteEnvVarsResponse200, default: 'Error' },
    detail: {
      tags: ['environmentVariables'],
      summary: 'List environment variables for a site',
      description:
        "Returns all environment variables for a site. This convenience method behaves the same as `getEnvVars` but doesn't require an `account_id` as input.",
      operationId: 'getSiteEnvVars',
    },
  })
