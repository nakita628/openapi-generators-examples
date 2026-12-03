import { Hono } from 'hono'
import { getEarlyDayMotionIdHandler } from '../routes'

export const earlyDayMotionHandler = new Hono().get(
  '/EarlyDayMotion/:id',
  getEarlyDayMotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
