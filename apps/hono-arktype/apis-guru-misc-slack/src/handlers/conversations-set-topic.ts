import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsSetTopicHandler = new Hono().post(
  '/conversations.setTopic',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe('Conversation to set the topic of'),
      'topic?': type('string').describe(
        'The new topic string. Does not support formatting or linkification.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
