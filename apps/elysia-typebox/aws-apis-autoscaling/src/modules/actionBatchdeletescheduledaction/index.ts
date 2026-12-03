import { Elysia, t } from 'elysia'
import { ActionBatchdeletescheduledactionModel } from './model'

export const actionBatchdeletescheduledaction = new Elysia()
  .get('/#Action=BatchDeleteScheduledAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchdeletescheduledactionModel.GET_BatchDeleteScheduledActionQuery,
    headers: ActionBatchdeletescheduledactionModel.GET_BatchDeleteScheduledActionHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes one or more scheduled actions for the specified Auto Scaling group.',
      operationId: 'GET_BatchDeleteScheduledAction',
    },
  })
  .post('/#Action=BatchDeleteScheduledAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchdeletescheduledactionModel.POST_BatchDeleteScheduledActionQuery,
    headers: ActionBatchdeletescheduledactionModel.POST_BatchDeleteScheduledActionHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes one or more scheduled actions for the specified Auto Scaling group.',
      operationId: 'POST_BatchDeleteScheduledAction',
    },
  })
