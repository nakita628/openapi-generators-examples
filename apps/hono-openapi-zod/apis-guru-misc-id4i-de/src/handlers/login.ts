import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { AccountCredentialsSchema, ApiErrorSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description: 'ID4i API Login',
    operationId: 'login',
    responses: {
      '200': { description: 'OK' },
      '401': {
        content: {
          'application/json': { schema: resolver(ApiErrorSchema) },
          'application/xml': { schema: resolver(ApiErrorSchema) },
        },
        description: 'Unauthorized',
      },
    },
    tags: ['Accounts'],
  }),
  validator('json', AccountCredentialsSchema),
  (c) => { throw new Error('Not implemented') },
)
