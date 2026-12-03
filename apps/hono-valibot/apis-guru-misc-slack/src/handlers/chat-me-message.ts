import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chatMeMessageHandler = new Hono().post(
  '/chat.meMessage',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
          ),
        ),
        text: v.pipe(v.string(), v.description('Text of the message to send.')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
