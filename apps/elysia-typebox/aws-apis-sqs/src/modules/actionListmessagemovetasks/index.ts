import { Elysia, t } from 'elysia'
import { ActionListmessagemovetasksModel } from './model'

export const actionListmessagemovetasks = new Elysia()
  .get('/#Action=ListMessageMoveTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmessagemovetasksModel.GET_ListMessageMoveTasksQuery,
    headers: ActionListmessagemovetasksModel.GET_ListMessageMoveTasksHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets the most recent message movement tasks (up to 10) under a specific source queue.</p> <note> <ul> <li> <p>This action is currently limited to supporting message redrive from <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">dead-letter queues (DLQs)</a> only. In this context, the source queue is the dead-letter queue (DLQ), while the destination queue can be the original source queue (from which the messages were driven to the dead-letter-queue), or a custom destination queue. </p> </li> <li> <p>Currently, only standard queues are supported.</p> </li> <li> <p>Only one active message movement task is supported per queue at any given time.</p> </li> </ul> </note>',
      operationId: 'GET_ListMessageMoveTasks',
    },
  })
  .post('/#Action=ListMessageMoveTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmessagemovetasksModel.POST_ListMessageMoveTasksQuery,
    headers: ActionListmessagemovetasksModel.POST_ListMessageMoveTasksHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets the most recent message movement tasks (up to 10) under a specific source queue.</p> <note> <ul> <li> <p>This action is currently limited to supporting message redrive from <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">dead-letter queues (DLQs)</a> only. In this context, the source queue is the dead-letter queue (DLQ), while the destination queue can be the original source queue (from which the messages were driven to the dead-letter-queue), or a custom destination queue. </p> </li> <li> <p>Currently, only standard queues are supported.</p> </li> <li> <p>Only one active message movement task is supported per queue at any given time.</p> </li> </ul> </note>',
      operationId: 'POST_ListMessageMoveTasks',
    },
  })
