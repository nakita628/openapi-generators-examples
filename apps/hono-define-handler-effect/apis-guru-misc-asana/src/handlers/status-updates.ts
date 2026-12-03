import { Hono } from 'hono'
import {
  getStatusUpdatesHandler,
  postStatusUpdatesHandler,
  getStatusUpdatesStatusGidHandler,
  deleteStatusUpdatesStatusGidHandler,
} from '../routes'

export const statusUpdatesHandler = new Hono()
  .get(
    '/status_updates',
    getStatusUpdatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/status_updates',
    postStatusUpdatesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_updates/:status_gid',
    getStatusUpdatesStatusGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/status_updates/:status_gid',
    deleteStatusUpdatesStatusGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
