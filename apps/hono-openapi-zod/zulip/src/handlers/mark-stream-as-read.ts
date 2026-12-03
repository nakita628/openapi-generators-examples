import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      stream_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'The ID of the channel to access.\n', examples: [43] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
