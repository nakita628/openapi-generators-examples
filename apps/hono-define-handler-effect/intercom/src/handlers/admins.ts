import { Hono } from 'hono'
import {
  putAdminsAdminIdAwayHandler,
  getAdminsActivityLogsHandler,
  postAdminsActivityLogsSearchHandler,
  getAdminsActivityLogEventTypesHandler,
  getAdminsHandler,
  getAdminsAdminIdHandler,
  deleteAdminsRemoveHandler,
} from '../routes'

export const adminsHandler = new Hono()
  .put(
    '/admins/:admin_id/away',
    putAdminsAdminIdAwayHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admins/activity_logs',
    getAdminsActivityLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admins/activity_logs/search',
    postAdminsActivityLogsSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admins/activity_log_event_types',
    getAdminsActivityLogEventTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admins',
    getAdminsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admins/:admin_id',
    getAdminsAdminIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admins/remove',
    deleteAdminsRemoveHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
