import { Hono } from 'hono'
import { getTaskEventsIndexHandler, getTaskEventsIdIndexHandler } from '../routes'

export const taskEventsHandler = new Hono()
  .get(
    '/task_events/',
    getTaskEventsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_events/:id/',
    getTaskEventsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
