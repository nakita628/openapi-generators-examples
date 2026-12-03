import { Hono } from 'hono'
import { getScheduleHandler } from '../routes'

export const scheduleHandler = new Hono().get(
  '/schedule',
  getScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
