import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      locale: z.string().exactOptional(),
      spritesheets: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
