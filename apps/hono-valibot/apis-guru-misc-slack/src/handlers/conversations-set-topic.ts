import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsSetTopicHandler = new Hono().post(
  '/conversations.setTopic',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(v.string(), v.description('Conversation to set the topic of')),
        topic: v.pipe(
          v.string(),
          v.description('The new topic string. Does not support formatting or linkification.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
