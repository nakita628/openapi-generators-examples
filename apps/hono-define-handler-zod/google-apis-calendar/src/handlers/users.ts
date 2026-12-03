import { Hono } from 'hono'
import {
  getUsersMeCalendarListHandler,
  postUsersMeCalendarListHandler,
  postUsersMeCalendarListWatchHandler,
  getUsersMeCalendarListCalendarIdHandler,
  putUsersMeCalendarListCalendarIdHandler,
  deleteUsersMeCalendarListCalendarIdHandler,
  patchUsersMeCalendarListCalendarIdHandler,
  getUsersMeSettingsHandler,
  postUsersMeSettingsWatchHandler,
  getUsersMeSettingsSettingHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/me/calendarList',
    getUsersMeCalendarListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/calendarList',
    postUsersMeCalendarListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/calendarList/watch',
    postUsersMeCalendarListWatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/calendarList/:calendarId',
    getUsersMeCalendarListCalendarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me/calendarList/:calendarId',
    putUsersMeCalendarListCalendarIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/calendarList/:calendarId',
    deleteUsersMeCalendarListCalendarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/me/calendarList/:calendarId',
    patchUsersMeCalendarListCalendarIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/settings',
    getUsersMeSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/settings/watch',
    postUsersMeSettingsWatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/settings/:setting',
    getUsersMeSettingsSettingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
