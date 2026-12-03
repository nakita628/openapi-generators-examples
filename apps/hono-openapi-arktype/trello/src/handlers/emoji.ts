import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'locale?': 'string',
      'spritesheets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
