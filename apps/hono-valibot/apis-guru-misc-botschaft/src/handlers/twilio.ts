import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TwilioMessageRequestSchema } from '../components'

export const twilioHandler = new Hono()
  .get(
    '/twilio',
    sValidator(
      'query',
      v.object({
        to: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/twilio',
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    sValidator('json', TwilioMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
