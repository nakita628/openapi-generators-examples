import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SlackMessageRequestSchema } from '../components'

export const slackHandler = new Hono()
  .get(
    '/slack',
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
    '/slack',
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    sValidator('json', SlackMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
