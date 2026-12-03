import { Hono } from 'hono'
import {
  getDiscoursePostEventEventsJsonHandler,
  getDiscoursePostEventEventsIcsHandler,
} from '../routes'

export const discoursePostEventHandler = new Hono()
  .get(
    '/discourse-post-event/events.json',
    getDiscoursePostEventEventsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discourse-post-event/events.ics',
    getDiscoursePostEventEventsIcsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
