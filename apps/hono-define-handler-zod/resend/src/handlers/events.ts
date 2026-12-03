import { Hono } from 'hono'
import {
  getEventsHandler,
  postEventsHandler,
  postEventsSendHandler,
  getEventsIdentifierHandler,
  deleteEventsIdentifierHandler,
  patchEventsIdentifierHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events',
    postEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/send',
    postEventsSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:identifier',
    getEventsIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/:identifier',
    deleteEventsIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/events/:identifier',
    patchEventsIdentifierHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
