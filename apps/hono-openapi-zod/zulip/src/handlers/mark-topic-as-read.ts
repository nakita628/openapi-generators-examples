import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { SimpleSuccessResponse } from '../components'

export const markTopicAsReadHandler = new Hono().post(
  '/mark_topic_as_read',
  describeRoute({
    deprecated: true,
    operationId: 'mark-topic-as-read',
    summary: 'Mark messages in a topic as read',
    tags: ['messages'],
    description:
      'Mark all the unread messages in a topic as read.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n',
    responses: { '200': SimpleSuccessResponse },
  }),
  validator(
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
