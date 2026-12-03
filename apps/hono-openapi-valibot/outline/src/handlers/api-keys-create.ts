import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(v.partial(v.object({ data: ApiKeySchema }))) },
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A name to identify the API key.'),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('An optional date and time when the key should expire.'),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An optional list of scopes to restrict which endpoints the key can access.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
