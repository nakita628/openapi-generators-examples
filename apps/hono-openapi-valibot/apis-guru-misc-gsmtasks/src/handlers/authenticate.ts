import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { AuthTokenSchema } from '../components'

export const authenticateHandler = new Hono().post(
  '/authenticate/',
  describeRoute({
    operationId: 'authenticate_create',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AuthTokenSchema) } },
        description: '',
      },
    },
    tags: ['authenticate'],
  }),
  validator('json', AuthTokenSchema),
  validator('form', AuthTokenSchema),
  (c) => { throw new Error('Not implemented') },
)
