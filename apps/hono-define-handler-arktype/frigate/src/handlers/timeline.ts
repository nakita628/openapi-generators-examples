import { Hono } from 'hono'
import { getTimelineHandler, getTimelineHourlyHandler } from '../routes'

export const timelineHandler = new Hono()
  .get(
    '/timeline',
    getTimelineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timeline/hourly',
    getTimelineHourlyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
