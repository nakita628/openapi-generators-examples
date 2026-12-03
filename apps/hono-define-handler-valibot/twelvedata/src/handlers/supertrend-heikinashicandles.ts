import { Hono } from 'hono'
import { getSupertrendHeikinashicandlesHandler } from '../routes'

export const supertrendHeikinashicandlesHandler = new Hono().get(
  '/supertrend_heikinashicandles',
  getSupertrendHeikinashicandlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
