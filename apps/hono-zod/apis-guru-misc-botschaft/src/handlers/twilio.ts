import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TwilioMessageRequestSchema } from '../components'

export const twilioHandler = new Hono()
  .get(
    '/twilio',
    sValidator(
      'query',
      z.object({
        to: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/twilio',
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    sValidator('json', TwilioMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
