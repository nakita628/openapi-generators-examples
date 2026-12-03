import { Elysia, t } from 'elysia'
import { ActionDeletescheduledactionModel } from './model'

export const actionDeletescheduledaction = new Elysia()
  .get('/#Action=DeleteScheduledAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletescheduledactionModel.GET_DeleteScheduledActionQuery,
    headers: ActionDeletescheduledactionModel.GET_DeleteScheduledActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a scheduled action. ',
      operationId: 'GET_DeleteScheduledAction',
    },
  })
  .post('/#Action=DeleteScheduledAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletescheduledactionModel.POST_DeleteScheduledActionQuery,
    headers: ActionDeletescheduledactionModel.POST_DeleteScheduledActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a scheduled action. ',
      operationId: 'POST_DeleteScheduledAction',
    },
  })
