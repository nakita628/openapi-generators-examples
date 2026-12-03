import { Hono } from 'hono'
import {
  getUserHandler,
  putUserHandler,
  postUserHandler,
  postUserImportFromPlexHandler,
  postUserRegisterPushSubscriptionHandler,
  getUserUserIdPushSubscriptionsHandler,
  getUserUserIdPushSubscriptionEndpointHandler,
  deleteUserUserIdPushSubscriptionEndpointHandler,
  getUserUserIdHandler,
  putUserUserIdHandler,
  deleteUserUserIdHandler,
  getUserUserIdRequestsHandler,
  getUserUserIdQuotaHandler,
  getUserUserIdWatchlistHandler,
  getUserUserIdSettingsMainHandler,
  postUserUserIdSettingsMainHandler,
  getUserUserIdSettingsPasswordHandler,
  postUserUserIdSettingsPasswordHandler,
  getUserUserIdSettingsNotificationsHandler,
  postUserUserIdSettingsNotificationsHandler,
  getUserUserIdSettingsPermissionsHandler,
  postUserUserIdSettingsPermissionsHandler,
  getUserUserIdWatchDataHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user',
    putUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user',
    postUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/import-from-plex',
    postUserImportFromPlexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/registerPushSubscription',
    postUserRegisterPushSubscriptionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/pushSubscriptions',
    getUserUserIdPushSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/pushSubscription/:endpoint',
    getUserUserIdPushSubscriptionEndpointHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userId/pushSubscription/:endpoint',
    deleteUserUserIdPushSubscriptionEndpointHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId',
    getUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userId',
    putUserUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userId',
    deleteUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/requests',
    getUserUserIdRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/quota',
    getUserUserIdQuotaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/watchlist',
    getUserUserIdWatchlistHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/settings/main',
    getUserUserIdSettingsMainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userId/settings/main',
    postUserUserIdSettingsMainHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/settings/password',
    getUserUserIdSettingsPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userId/settings/password',
    postUserUserIdSettingsPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/settings/notifications',
    getUserUserIdSettingsNotificationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userId/settings/notifications',
    postUserUserIdSettingsNotificationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/settings/permissions',
    getUserUserIdSettingsPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userId/settings/permissions',
    postUserUserIdSettingsPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/watch_data',
    getUserUserIdWatchDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
