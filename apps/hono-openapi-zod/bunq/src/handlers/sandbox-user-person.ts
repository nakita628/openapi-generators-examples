import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SandboxUserPersonSchema,
  SandboxUserPersonCreateSchema,
  GenericErrorResponse,
} from '../components'

export const sandboxUserPersonHandler = new Hono().post(
  '/sandbox-user-person',
  describeRoute({
    tags: ['sandbox-user-person'],
    summary: '',
    operationId: 'CREATE_SandboxUserPerson',
    description: 'Used to create a sandbox userPerson.',
    responses: {
      '200': {
        description: 'Used to create a sandbox userPerson.',
        content: { 'application/json': { schema: resolver(SandboxUserPersonCreateSchema) } },
        headers: {
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
  }),
  validator(
    'header',
    z.object({
      'cache-control': z.string().exactOptional(),
      'user-agent': z.string(),
      'x-bunq-language': z.string().exactOptional(),
      'x-bunq-region': z.string().exactOptional(),
      'x-bunq-client-request-id': z.string().exactOptional(),
      'x-bunq-geolocation': z.string().exactOptional(),
      'x-bunq-client-authentication': z.string(),
    }),
  ),
  validator('json', SandboxUserPersonSchema),
  (c) => { throw new Error('Not implemented') },
)
