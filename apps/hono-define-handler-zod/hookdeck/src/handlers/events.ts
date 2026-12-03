import { Hono } from 'hono'
import {
  getEventsHandler,
  getEventsIdHandler,
  getEventsIdRawBodyHandler,
  postEventsIdRetryHandler,
  putEventsIdMuteHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:id',
    getEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:id/raw_body',
    getEventsIdRawBodyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/:id/retry',
    postEventsIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/:id/mute',
    putEventsIdMuteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
