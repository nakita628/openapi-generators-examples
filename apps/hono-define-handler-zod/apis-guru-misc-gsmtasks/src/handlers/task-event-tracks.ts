import { Hono } from 'hono'
import { getTaskEventTracksIndexHandler, getTaskEventTracksIdIndexHandler } from '../routes'

export const taskEventTracksHandler = new Hono()
  .get(
    '/task_event_tracks/',
    getTaskEventTracksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_event_tracks/:id/',
    getTaskEventTracksIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
