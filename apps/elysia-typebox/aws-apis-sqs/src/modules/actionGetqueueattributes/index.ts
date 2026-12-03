import { Elysia, t } from 'elysia'
import { ActionGetqueueattributesModel } from './model'

export const actionGetqueueattributes = new Elysia()
  .get(
    '/:AccountNumber/:QueueName/#Action=GetQueueAttributes',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ActionGetqueueattributesModel.GET_GetQueueAttributesParams,
      query: ActionGetqueueattributesModel.GET_GetQueueAttributesQuery,
      headers: ActionGetqueueattributesModel.GET_GetQueueAttributesHeaders,
      response: { 200: t.Void(), 480: t.Void() },
      detail: {
        tags: [],
        description:
          '<p>Gets attributes for the specified queue.</p> <note> <p>To determine whether a queue is <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html">FIFO</a>, you can check whether <code>QueueName</code> ends with the <code>.fifo</code> suffix.</p> </note>',
        operationId: 'GET_GetQueueAttributes',
      },
    },
  )
  .post('/#Action=GetQueueAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetqueueattributesModel.POST_GetQueueAttributesQuery,
    headers: ActionGetqueueattributesModel.POST_GetQueueAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets attributes for the specified queue.</p> <note> <p>To determine whether a queue is <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html">FIFO</a>, you can check whether <code>QueueName</code> ends with the <code>.fifo</code> suffix.</p> </note>',
      operationId: 'POST_GetQueueAttributes',
    },
  })
