import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { MarkStreamAsReadModel } from './model'

export const markStreamAsRead = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/mark_stream_as_read', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarkStreamAsReadModel.markStreamAsReadBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['messages'],
      summary: 'Mark messages in a channel as read',
      description:
        'Mark all the unread messages in a channel as read.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n',
      operationId: 'mark-stream-as-read',
    },
  })
