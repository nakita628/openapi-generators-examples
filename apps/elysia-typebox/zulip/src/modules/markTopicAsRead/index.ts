import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { MarkTopicAsReadModel } from './model'

export const markTopicAsRead = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/mark_topic_as_read', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarkTopicAsReadModel.markTopicAsReadBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['messages'],
      summary: 'Mark messages in a topic as read',
      description:
        'Mark all the unread messages in a topic as read.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n',
      operationId: 'mark-topic-as-read',
    },
  })
