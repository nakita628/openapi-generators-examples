import { Hono } from 'hono'
import {
  getStatusUpdatesStatusUpdateGidHandler,
  deleteStatusUpdatesStatusUpdateGidHandler,
  getStatusUpdatesHandler,
  postStatusUpdatesHandler,
} from '../routes'

export const statusUpdatesHandler = new Hono()
  .get(
    '/status_updates/:status_update_gid',
    getStatusUpdatesStatusUpdateGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/status_updates/:status_update_gid',
    deleteStatusUpdatesStatusUpdateGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_updates',
    getStatusUpdatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/status_updates',
    postStatusUpdatesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
