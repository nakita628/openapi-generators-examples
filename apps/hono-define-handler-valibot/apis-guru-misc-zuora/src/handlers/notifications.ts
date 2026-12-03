import { Hono } from 'hono'
import {
  getNotificationsEmailTemplatesHandler,
  postNotificationsEmailTemplatesHandler,
  getNotificationsEmailTemplatesIdHandler,
  putNotificationsEmailTemplatesIdHandler,
  deleteNotificationsEmailTemplatesIdHandler,
  deleteNotificationsHistoryHandler,
  getNotificationsHistoryTasksIdHandler,
  getNotificationsNotificationDefinitionsHandler,
  postNotificationsNotificationDefinitionsHandler,
  getNotificationsNotificationDefinitionsIdHandler,
  putNotificationsNotificationDefinitionsIdHandler,
  deleteNotificationsNotificationDefinitionsIdHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/email-templates',
    getNotificationsEmailTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/email-templates',
    postNotificationsEmailTemplatesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/email-templates/:id',
    getNotificationsEmailTemplatesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/email-templates/:id',
    putNotificationsEmailTemplatesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/email-templates/:id',
    deleteNotificationsEmailTemplatesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/history',
    deleteNotificationsHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/history/tasks/:id',
    getNotificationsHistoryTasksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/notification-definitions',
    getNotificationsNotificationDefinitionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/notification-definitions',
    postNotificationsNotificationDefinitionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/notification-definitions/:id',
    getNotificationsNotificationDefinitionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/notification-definitions/:id',
    putNotificationsNotificationDefinitionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/notification-definitions/:id',
    deleteNotificationsNotificationDefinitionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
