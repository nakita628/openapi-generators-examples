import { Hono } from 'hono'
import { getLinearregslopeHandler } from '../routes'

export const linearregslopeHandler = new Hono().get(
  '/linearregslope',
  getLinearregslopeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
