import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DiscordMessageRequestSchema } from '../components'

export const discordHandler = new Hono()
  .get(
    '/discord',
    sValidator(
      'query',
      v.object({
        channel: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/discord',
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    sValidator('json', DiscordMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
