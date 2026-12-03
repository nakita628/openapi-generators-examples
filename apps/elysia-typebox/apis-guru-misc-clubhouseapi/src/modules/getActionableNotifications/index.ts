import { Elysia, t } from 'elysia'
import { GetActionableNotificationsModel } from './model'

export const getActionableNotifications = new Elysia().get(
  '/get_actionable_notifications',
  () => { throw new Error('Not implemented') },
  {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'get actionable notifications (the bell again)',
      operationId: 'getGet_actionable_notifications',
    },
  },
)
