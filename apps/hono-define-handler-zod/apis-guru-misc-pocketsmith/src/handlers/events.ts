import { Hono } from 'hono'
import { getEventsIdHandler, putEventsIdHandler, deleteEventsIdHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/:id',
    getEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/:id',
    putEventsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/:id',
    deleteEventsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
