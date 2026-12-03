import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chatMeMessageHandler = new Hono().post(
  '/chat.meMessage',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe(
        'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
      ),
      'text?': type('string').describe('Text of the message to send.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
