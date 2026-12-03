import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EmojiSchema } from '../components'

export const emojiHandler = new Hono().get(
  '/emoji',
  describeRoute({
    tags: [],
    summary: 'List available Emoji',
    description: 'List available Emoji',
    operationId: 'emoji',
    security: [{ OAuth2: [] }],
    deprecated: false,
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(EmojiSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.object({
      locale: v.optional(v.string()),
      spritesheets: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
