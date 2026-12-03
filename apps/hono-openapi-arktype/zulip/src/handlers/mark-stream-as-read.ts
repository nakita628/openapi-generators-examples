import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      stream_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The ID of the channel to access.\n'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
