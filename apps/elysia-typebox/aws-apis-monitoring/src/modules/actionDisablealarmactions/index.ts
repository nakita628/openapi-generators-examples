import { Elysia, t } from 'elysia'
import { ActionDisablealarmactionsModel } from './model'

export const actionDisablealarmactions = new Elysia()
  .get('/#Action=DisableAlarmActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablealarmactionsModel.GET_DisableAlarmActionsQuery,
    headers: ActionDisablealarmactionsModel.GET_DisableAlarmActionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.",
      operationId: 'GET_DisableAlarmActions',
    },
  })
  .post('/#Action=DisableAlarmActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablealarmactionsModel.POST_DisableAlarmActionsQuery,
    headers: ActionDisablealarmactionsModel.POST_DisableAlarmActionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.",
      operationId: 'POST_DisableAlarmActions',
    },
  })
