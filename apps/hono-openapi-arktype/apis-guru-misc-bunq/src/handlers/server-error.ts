import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ServerErrorSchema, ServerErrorCreateSchema, GenericErrorResponse } from '../components'

export const serverErrorHandler = new Hono().post(
  '/server-error',
  describeRoute({
    description: 'An endpoint that will always throw an error.',
    operationId: 'CREATE_ServerError',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ServerErrorCreateSchema) } },
        description: 'An endpoint that will always throw an error.',
        headers: {
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
    summary: '',
    tags: ['server-error'],
  }),
  validator(
    'header',
    type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    }),
  ),
  validator('json', ServerErrorSchema),
  (c) => { throw new Error('Not implemented') },
)
