import { Hono } from 'hono'
import {
  getUserMeHandler,
  getUserMeNotificationSettingsOrgOrgIdHandler,
  putUserMeNotificationSettingsOrgOrgIdHandler,
  getUserMeNotificationSettingsOrgOrgIdProjectProjectIdHandler,
  putUserMeNotificationSettingsOrgOrgIdProjectProjectIdHandler,
  getUserUserIdHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user/me',
    getUserMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/me/notification-settings/org/:orgId',
    getUserMeNotificationSettingsOrgOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/me/notification-settings/org/:orgId',
    putUserMeNotificationSettingsOrgOrgIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    getUserMeNotificationSettingsOrgOrgIdProjectProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    putUserMeNotificationSettingsOrgOrgIdProjectProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId',
    getUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
