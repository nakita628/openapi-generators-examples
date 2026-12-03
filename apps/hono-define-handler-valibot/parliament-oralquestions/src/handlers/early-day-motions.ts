import { Hono } from 'hono'
import { getEarlyDayMotionsListHandler } from '../routes'

export const earlyDayMotionsHandler = new Hono().get(
  '/EarlyDayMotions/list',
  getEarlyDayMotionsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
