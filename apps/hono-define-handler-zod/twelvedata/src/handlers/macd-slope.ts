import { Hono } from 'hono'
import { getMacdSlopeHandler } from '../routes'

export const macdSlopeHandler = new Hono().get(
  '/macd_slope',
  getMacdSlopeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
