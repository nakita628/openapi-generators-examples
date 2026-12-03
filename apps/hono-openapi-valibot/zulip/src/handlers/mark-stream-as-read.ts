import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SimpleSuccessResponse } from '../components'

export const markStreamAsReadHandler = new Hono().post(
  '/mark_stream_as_read',
  describeRoute({
    deprecated: true,
    operationId: 'mark-stream-as-read',
    summary: 'Mark messages in a channel as read',
    tags: ['messages'],
    description:
      'Mark all the unread messages in a channel as read.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
