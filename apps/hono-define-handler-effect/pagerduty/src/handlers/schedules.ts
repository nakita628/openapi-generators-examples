import { Hono } from 'hono'
import {
  getSchedulesHandler,
  postSchedulesHandler,
  getSchedulesIdHandler,
  putSchedulesIdHandler,
  deleteSchedulesIdHandler,
  getSchedulesIdAuditRecordsHandler,
  getSchedulesIdOverridesHandler,
  postSchedulesIdOverridesHandler,
  deleteSchedulesIdOverridesOverrideIdHandler,
  getSchedulesIdUsersHandler,
  postSchedulesPreviewHandler,
} from '../routes'

export const schedulesHandler = new Hono()
  .get(
    '/schedules',
    getSchedulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schedules',
    postSchedulesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/:id',
    getSchedulesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/schedules/:id',
    putSchedulesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/schedules/:id',
    deleteSchedulesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/:id/audit/records',
    getSchedulesIdAuditRecordsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/:id/overrides',
    getSchedulesIdOverridesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schedules/:id/overrides',
    postSchedulesIdOverridesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/schedules/:id/overrides/:override_id',
    deleteSchedulesIdOverridesOverrideIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/:id/users',
    getSchedulesIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schedules/preview',
    postSchedulesPreviewHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
