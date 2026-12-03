import { Hono } from 'hono'
import { getBetaHandler } from '../routes'

export const betaHandler = new Hono().get(
  '/beta',
  getBetaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
