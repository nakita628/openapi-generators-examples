import { Hono } from 'hono'
import {
  getEventsYearHandler,
  getEventsYearKeysHandler,
  getEventsYearSimpleHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/:year',
    getEventsYearHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:year/keys',
    getEventsYearKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:year/simple',
    getEventsYearSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
