import { Elysia, t } from 'elysia'
import {
  ChangeMessageVisibilityBatchRequestEntrySchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionChangemessagevisibilitybatchModel } from './model'

export const actionChangemessagevisibilitybatch = new Elysia()
  .model({
    ChangeMessageVisibilityBatchRequestEntry: ChangeMessageVisibilityBatchRequestEntrySchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .get(
    '/:AccountNumber/:QueueName/#Action=ChangeMessageVisibilityBatch',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ActionChangemessagevisibilitybatchModel.GET_ChangeMessageVisibilityBatchParams,
      query: ActionChangemessagevisibilitybatchModel.GET_ChangeMessageVisibilityBatchQuery,
      headers: ActionChangemessagevisibilitybatchModel.GET_ChangeMessageVisibilityBatchHeaders,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
      detail: {
        tags: [],
        description:
          '<p>Changes the visibility timeout of multiple messages. This is a batch version of <code> <a>ChangeMessageVisibility</a>.</code> The result of the action on each message is reported individually in the response. You can send up to 10 <code> <a>ChangeMessageVisibility</a> </code> requests with each <code>ChangeMessageVisibilityBatch</code> action.</p> <important> <p>Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> </important>',
        operationId: 'GET_ChangeMessageVisibilityBatch',
      },
    },
  )
  .post('/#Action=ChangeMessageVisibilityBatch', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionChangemessagevisibilitybatchModel.POST_ChangeMessageVisibilityBatchQuery,
    headers: ActionChangemessagevisibilitybatchModel.POST_ChangeMessageVisibilityBatchHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes the visibility timeout of multiple messages. This is a batch version of <code> <a>ChangeMessageVisibility</a>.</code> The result of the action on each message is reported individually in the response. You can send up to 10 <code> <a>ChangeMessageVisibility</a> </code> requests with each <code>ChangeMessageVisibilityBatch</code> action.</p> <important> <p>Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> </important>',
      operationId: 'POST_ChangeMessageVisibilityBatch',
    },
  })
