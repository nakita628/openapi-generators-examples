import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DiscordMessageRequestSchema } from '../components'

export const discordHandler = new Hono()
  .get(
    '/discord',
    sValidator(
      'query',
      z.object({
        channel: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/discord',
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    sValidator('json', DiscordMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
