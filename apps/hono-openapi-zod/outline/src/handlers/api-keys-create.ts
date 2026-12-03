import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiKeySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const apiKeysCreateHandler = new Hono().post(
  '/apiKeys.create',
  describeRoute({
    tags: ['ApiKeys'],
    summary: 'Create an API key',
    description:
      'Create a new personal API key for the authenticated user. The full key `value` is only returned in this response and cannot be retrieved again, so it should be stored securely.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: ApiKeySchema.exactOptional() })),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'apiKeysCreate',
  }),
  validator(
    'json',
    z.object({
      name: z.string().max(255).meta({ description: 'A name to identify the API key.' }),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'An optional date and time when the key should expire.' })
        .exactOptional(),
      scope: z
        .array(z.string())
        .meta({
          description: 'An optional list of scopes to restrict which endpoints the key can access.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
