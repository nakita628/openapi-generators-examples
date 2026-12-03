import { Hono } from 'hono'
import { getEventsIndexHandler, getEventsIdIndexHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/',
    getEventsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:id/',
    getEventsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
