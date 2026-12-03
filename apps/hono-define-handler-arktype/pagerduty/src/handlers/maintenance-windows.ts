import { Hono } from 'hono'
import {
  getMaintenanceWindowsHandler,
  postMaintenanceWindowsHandler,
  getMaintenanceWindowsIdHandler,
  putMaintenanceWindowsIdHandler,
  deleteMaintenanceWindowsIdHandler,
} from '../routes'

export const maintenanceWindowsHandler = new Hono()
  .get(
    '/maintenance_windows',
    getMaintenanceWindowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/maintenance_windows',
    postMaintenanceWindowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/maintenance_windows/:id',
    getMaintenanceWindowsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/maintenance_windows/:id',
    putMaintenanceWindowsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/maintenance_windows/:id',
    deleteMaintenanceWindowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
