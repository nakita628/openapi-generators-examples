import { Hono } from 'hono'
import {
  getMaintenanceHandler,
  postMaintenanceHandler,
  putMaintenanceIdHandler,
  deleteMaintenanceIdHandler,
} from '../routes'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    getMaintenanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/maintenance',
    postMaintenanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/maintenance/:id',
    putMaintenanceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/maintenance/:id',
    deleteMaintenanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
