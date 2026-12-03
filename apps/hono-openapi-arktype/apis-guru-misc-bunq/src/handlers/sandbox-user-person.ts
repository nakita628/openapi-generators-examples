import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SandboxUserPersonSchema,
  SandboxUserPersonCreateSchema,
  GenericErrorResponse,
} from '../components'

export const sandboxUserPersonHandler = new Hono().post(
  '/sandbox-user-person',
  describeRoute({
    description: 'Used to create a sandbox userPerson.',
    operationId: 'CREATE_SandboxUserPerson',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SandboxUserPersonCreateSchema) } },
        description: 'Used to create a sandbox userPerson.',
        headers: {
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
    summary: '',
    tags: ['sandbox-user-person'],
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
  validator('json', SandboxUserPersonSchema),
  (c) => { throw new Error('Not implemented') },
)
