import { Hono } from 'hono'
import { getSchedulesHandler } from '../routes'

export const schedulesHandler = new Hono().get(
  '/schedules',
  getSchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
