import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emojiHandler = new Hono().get(
  '/emoji',
  sValidator(
    'query',
    z.object({
      locale: z.string().exactOptional(),
      spritesheets: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
