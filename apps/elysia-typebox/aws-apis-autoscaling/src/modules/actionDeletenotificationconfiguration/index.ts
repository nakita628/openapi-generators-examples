import { Elysia, t } from 'elysia'
import { ActionDeletenotificationconfigurationModel } from './model'

export const actionDeletenotificationconfiguration = new Elysia()
  .get('/#Action=DeleteNotificationConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenotificationconfigurationModel.GET_DeleteNotificationConfigurationQuery,
    headers: ActionDeletenotificationconfigurationModel.GET_DeleteNotificationConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified notification.',
      operationId: 'GET_DeleteNotificationConfiguration',
    },
  })
  .post('/#Action=DeleteNotificationConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenotificationconfigurationModel.POST_DeleteNotificationConfigurationQuery,
    headers: ActionDeletenotificationconfigurationModel.POST_DeleteNotificationConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified notification.',
      operationId: 'POST_DeleteNotificationConfiguration',
    },
  })
