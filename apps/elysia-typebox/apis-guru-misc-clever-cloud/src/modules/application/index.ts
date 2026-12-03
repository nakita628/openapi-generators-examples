import { Elysia, t } from 'elysia'
import { ApplicationModel } from './model'

export const application = new Elysia()
  .get('/application/:appId/environment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApplicationModel.getApplicationByAppIdEnvironmentParams,
    query: ApplicationModel.getApplicationByAppIdEnvironmentQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all'], operationId: 'getApplicationByAppIdEnvironment' },
  })
  .put('/application/:appId/environment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApplicationModel.putApplicationByAppIdEnvironmentParams,
    query: ApplicationModel.putApplicationByAppIdEnvironmentQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all'], operationId: 'putApplicationByAppIdEnvironment' },
  })
