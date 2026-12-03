import { Hono } from 'hono'
import { getIntervalsHandler } from '../routes'

export const intervalsHandler = new Hono().get(
  '/intervals',
  getIntervalsHandler(async (c) => { throw new Error('Not implemented') }),
)
