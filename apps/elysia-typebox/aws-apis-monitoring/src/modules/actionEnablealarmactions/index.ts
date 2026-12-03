import { Elysia, t } from 'elysia'
import { ActionEnablealarmactionsModel } from './model'

export const actionEnablealarmactions = new Elysia()
  .get('/#Action=EnableAlarmActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablealarmactionsModel.GET_EnableAlarmActionsQuery,
    headers: ActionEnablealarmactionsModel.GET_EnableAlarmActionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Enables the actions for the specified alarms.',
      operationId: 'GET_EnableAlarmActions',
    },
  })
  .post('/#Action=EnableAlarmActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablealarmactionsModel.POST_EnableAlarmActionsQuery,
    headers: ActionEnablealarmactionsModel.POST_EnableAlarmActionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Enables the actions for the specified alarms.',
      operationId: 'POST_EnableAlarmActions',
    },
  })
