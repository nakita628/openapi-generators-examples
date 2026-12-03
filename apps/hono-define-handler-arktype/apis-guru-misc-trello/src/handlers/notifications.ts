import { Hono } from 'hono'
import {
  postNotificationsAllReadHandler,
  getNotificationsIdNotificationHandler,
  putNotificationsIdNotificationHandler,
  getNotificationsIdNotificationBoardHandler,
  getNotificationsIdNotificationBoardFieldHandler,
  getNotificationsIdNotificationCardHandler,
  getNotificationsIdNotificationCardFieldHandler,
  getNotificationsIdNotificationDisplayHandler,
  getNotificationsIdNotificationEntitiesHandler,
  getNotificationsIdNotificationListHandler,
  getNotificationsIdNotificationListFieldHandler,
  getNotificationsIdNotificationMemberHandler,
  getNotificationsIdNotificationMemberFieldHandler,
  getNotificationsIdNotificationMemberCreatorHandler,
  getNotificationsIdNotificationMemberCreatorFieldHandler,
  getNotificationsIdNotificationOrganizationHandler,
  getNotificationsIdNotificationOrganizationFieldHandler,
  putNotificationsIdNotificationUnreadHandler,
  getNotificationsIdNotificationFieldHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .post(
    '/notifications/all/read',
    postNotificationsAllReadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification',
    getNotificationsIdNotificationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/:idNotification',
    putNotificationsIdNotificationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/board',
    getNotificationsIdNotificationBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/board/:field',
    getNotificationsIdNotificationBoardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/card',
    getNotificationsIdNotificationCardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/card/:field',
    getNotificationsIdNotificationCardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/display',
    getNotificationsIdNotificationDisplayHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/entities',
    getNotificationsIdNotificationEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/list',
    getNotificationsIdNotificationListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/list/:field',
    getNotificationsIdNotificationListFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/member',
    getNotificationsIdNotificationMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/member/:field',
    getNotificationsIdNotificationMemberFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/memberCreator',
    getNotificationsIdNotificationMemberCreatorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/memberCreator/:field',
    getNotificationsIdNotificationMemberCreatorFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/organization',
    getNotificationsIdNotificationOrganizationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/organization/:field',
    getNotificationsIdNotificationOrganizationFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/:idNotification/unread',
    putNotificationsIdNotificationUnreadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:idNotification/:field',
    getNotificationsIdNotificationFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
