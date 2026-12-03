import { Hono } from 'hono'
import { getStopScanIdHandler } from '../routes'

export const stopHandler = new Hono().get(
  '/stop/:scanId',
  getStopScanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
