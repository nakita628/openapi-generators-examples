import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const markTopicAsReadHandler = new Hono().post(
  '/mark_topic_as_read',
  sValidator(
    'form',
    z.object({
      stream_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'The ID of the channel to access.\n', examples: [43] }),
      topic_name: z
        .string()
        .meta({
          description:
            'The name of the topic whose messages should be marked as read.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
          examples: ['new coffee machine'],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
