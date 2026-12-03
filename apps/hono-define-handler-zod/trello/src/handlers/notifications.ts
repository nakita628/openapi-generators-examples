import { Hono } from 'hono'
import {
  getNotificationsIdHandler,
  putNotificationsIdHandler,
  getNotificationsIdFieldHandler,
  postNotificationsAllReadHandler,
  putNotificationsIdUnreadHandler,
  getNotificationsIdBoardHandler,
  getNotificationsIdCardHandler,
  getNotificationsIdListHandler,
  getNotificationsIdMemberHandler,
  getNotificationsIdMemberCreatorHandler,
  getNotificationsIdOrganizationHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/:id',
    getNotificationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/:id',
    putNotificationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id/:field',
    getNotificationsIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/all/read',
    postNotificationsAllReadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/:id/unread',
    putNotificationsIdUnreadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id/board',
    getNotificationsIdBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id/card',
    getNotificationsIdCardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id/list',
    getNotificationsIdListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id/member',
    getNotificationsIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id/memberCreator',
    getNotificationsIdMemberCreatorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id/organization',
    getNotificationsIdOrganizationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
