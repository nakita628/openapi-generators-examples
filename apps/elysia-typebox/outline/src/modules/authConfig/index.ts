import { Elysia } from 'elysia'
import { AuthConfigModel } from './model'

export const authConfig = new Elysia().post('/auth.config', () => { throw new Error('Not implemented') }, {
  response: {
    200: AuthConfigModel.authConfigResponse200,
    429: AuthConfigModel.authConfigResponse429,
  },
  detail: {
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
    operationId: 'authConfig',
  },
})
