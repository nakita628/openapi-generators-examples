import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
