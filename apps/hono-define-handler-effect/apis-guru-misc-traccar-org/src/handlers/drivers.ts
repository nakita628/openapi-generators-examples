import { Hono } from 'hono'
import {
  getDriversHandler,
  postDriversHandler,
  putDriversIdHandler,
  deleteDriversIdHandler,
} from '../routes'

export const driversHandler = new Hono()
  .get(
    '/drivers',
    getDriversHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/drivers',
    postDriversHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/drivers/:id',
    putDriversIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/drivers/:id',
    deleteDriversIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
