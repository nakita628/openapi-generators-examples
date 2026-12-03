import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const markTopicAsReadHandler = new Hono().post(
  '/mark_topic_as_read',
  sValidator(
    'form',
    v.object({
      stream_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The ID of the channel to access.\n'),
        v.metadata({ examples: [43] }),
      ),
      topic_name: v.pipe(
        v.string(),
        v.description(
          'The name of the topic whose messages should be marked as read.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
        ),
        v.metadata({ examples: ['new coffee machine'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
