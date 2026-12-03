import { Elysia, t } from 'elysia'
import { DeleteMessageBatchRequestEntrySchema, StringSchema } from '../../components/schemas'
import { ActionDeletemessagebatchModel } from './model'

export const actionDeletemessagebatch = new Elysia()
  .model({
    DeleteMessageBatchRequestEntry: DeleteMessageBatchRequestEntrySchema,
    String: StringSchema,
  })
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteMessageBatch',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ActionDeletemessagebatchModel.GET_DeleteMessageBatchParams,
      query: ActionDeletemessagebatchModel.GET_DeleteMessageBatchQuery,
      headers: ActionDeletemessagebatchModel.GET_DeleteMessageBatchHeaders,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
      detail: {
        tags: [],
        description:
          '<p>Deletes up to ten messages from the specified queue. This is a batch version of <code> <a>DeleteMessage</a>.</code> The result of the action on each message is reported individually in the response.</p> <important> <p>Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> </important>',
        operationId: 'GET_DeleteMessageBatch',
      },
    },
  )
  .post('/#Action=DeleteMessageBatch', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletemessagebatchModel.POST_DeleteMessageBatchQuery,
    headers: ActionDeletemessagebatchModel.POST_DeleteMessageBatchHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes up to ten messages from the specified queue. This is a batch version of <code> <a>DeleteMessage</a>.</code> The result of the action on each message is reported individually in the response.</p> <important> <p>Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> </important>',
      operationId: 'POST_DeleteMessageBatch',
    },
  })
