import { Hono } from 'hono'
import {
  getEventsEventTriggersHandler,
  postEventsEventTriggersHandler,
  getEventsEventTriggersIdHandler,
  putEventsEventTriggersIdHandler,
  deleteEventsEventTriggersIdHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/event-triggers',
    getEventsEventTriggersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/event-triggers',
    postEventsEventTriggersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/event-triggers/:id',
    getEventsEventTriggersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/event-triggers/:id',
    putEventsEventTriggersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/event-triggers/:id',
    deleteEventsEventTriggersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
