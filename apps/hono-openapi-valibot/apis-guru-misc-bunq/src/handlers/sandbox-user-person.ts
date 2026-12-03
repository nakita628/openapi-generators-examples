import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'cache-control': v.optional(v.string()),
      'user-agent': v.string(),
      'x-bunq-language': v.optional(v.string()),
      'x-bunq-region': v.optional(v.string()),
      'x-bunq-client-request-id': v.optional(v.string()),
      'x-bunq-geolocation': v.optional(v.string()),
      'x-bunq-client-authentication': v.string(),
    }),
  ),
  validator('json', SandboxUserPersonSchema),
  (c) => { throw new Error('Not implemented') },
)
