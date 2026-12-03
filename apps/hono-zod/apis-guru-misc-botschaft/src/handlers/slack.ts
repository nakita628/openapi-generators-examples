import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SlackMessageRequestSchema } from '../components'

export const slackHandler = new Hono()
  .get(
    '/slack',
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
    '/slack',
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    sValidator('json', SlackMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
