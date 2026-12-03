import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { TokenRequestSchema, TokenResponseSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  describeRoute({
    operationId: 'auth.token',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TokenResponseSchema) } },
        description: 'successful operation',
      },
    },
    summary: 'Get token for accessing APIs',
    tags: ['authentication'],
  }),
  validator('json', TokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
