import { Hono } from 'hono'
import {
  postApiNotificationsArchiveSelectedJsonHandler,
  deleteApiNotificationsDeleteSelectedJsonHandler,
  getApiNotificationsJsonHandler,
  getApiNotificationsLookupJsonHandler,
  getApiNotificationsMarkReadSelectedJsonHandler,
  postApiNotificationsMuteSelectedJsonHandler,
  postApiNotificationsIdStarJsonHandler,
  postApiNotificationsSyncJsonHandler,
  getApiNotificationsSyncingJsonHandler,
  getApiNotificationsUnreadCountJsonHandler,
  getApiPinnedSearchesJsonHandler,
  postApiPinnedSearchesJsonHandler,
  getApiPinnedSearchesIdJsonHandler,
  deleteApiPinnedSearchesIdJsonHandler,
  patchApiPinnedSearchesIdJsonHandler,
  getApiUsersProfileJsonHandler,
  deleteApiUsersIdJsonHandler,
  patchApiUsersIdJsonHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/notifications/archive_selected.json',
    postApiNotificationsArchiveSelectedJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/notifications/delete_selected.json',
    deleteApiNotificationsDeleteSelectedJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notifications.json',
    getApiNotificationsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notifications/lookup.json',
    getApiNotificationsLookupJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notifications/mark_read_selected.json',
    getApiNotificationsMarkReadSelectedJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/notifications/mute_selected.json',
    postApiNotificationsMuteSelectedJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/notifications/:id/star.json',
    postApiNotificationsIdStarJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/notifications/sync.json',
    postApiNotificationsSyncJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notifications/syncing.json',
    getApiNotificationsSyncingJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notifications/unread_count.json',
    getApiNotificationsUnreadCountJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pinned_searches.json',
    getApiPinnedSearchesJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pinned_searches.json',
    postApiPinnedSearchesJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pinned_searches/:id.json',
    getApiPinnedSearchesIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/pinned_searches/:id.json',
    deleteApiPinnedSearchesIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/pinned_searches/:id.json',
    patchApiPinnedSearchesIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/profile.json',
    getApiUsersProfileJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:id.json',
    deleteApiUsersIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/users/:id.json',
    patchApiUsersIdJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
