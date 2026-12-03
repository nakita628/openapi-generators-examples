import { Elysia, t } from 'elysia'
import { ActionDeleteflowlogsModel } from './model'

export const actionDeleteflowlogs = new Elysia()
  .get('/#Action=DeleteFlowLogs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteflowlogsModel.GET_DeleteFlowLogsQuery,
    headers: ActionDeleteflowlogsModel.GET_DeleteFlowLogsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes one or more flow logs.',
      operationId: 'GET_DeleteFlowLogs',
    },
  })
  .post('/#Action=DeleteFlowLogs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteflowlogsModel.POST_DeleteFlowLogsQuery,
    headers: ActionDeleteflowlogsModel.POST_DeleteFlowLogsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes one or more flow logs.',
      operationId: 'POST_DeleteFlowLogs',
    },
  })
