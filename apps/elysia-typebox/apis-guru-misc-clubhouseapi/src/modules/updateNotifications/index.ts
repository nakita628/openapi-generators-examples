import { Elysia, t } from 'elysia'
import { UpdateNotificationsModel } from './model'

export const updateNotifications = new Elysia().post('/update_notifications', ({ body }) => { throw new Error('Not implemented') }, {
  body: UpdateNotificationsModel.postUpdate_notificationsBody,
  response: { 400: t.Void() },
  detail: {
    tags: [],
    summary: 'updates notification during signup.',
    operationId: 'postUpdate_notifications',
  },
})
