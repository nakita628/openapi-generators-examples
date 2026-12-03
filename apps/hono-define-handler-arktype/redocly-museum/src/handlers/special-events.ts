import { Hono } from 'hono'
import {
  getSpecialEventsHandler,
  postSpecialEventsHandler,
  getSpecialEventsEventIdHandler,
  deleteSpecialEventsEventIdHandler,
  patchSpecialEventsEventIdHandler,
} from '../routes'

export const specialEventsHandler = new Hono()
  .get(
    '/special-events',
    getSpecialEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/special-events',
    postSpecialEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/special-events/:eventId',
    getSpecialEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/special-events/:eventId',
    deleteSpecialEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/special-events/:eventId',
    patchSpecialEventsEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
