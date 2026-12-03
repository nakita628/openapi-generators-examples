import { Hono } from 'hono'
import { getGetstateabbreviationHandler } from '../routes'

export const getstateabbreviationHandler = new Hono().get(
  '/getstateabbreviation',
  getGetstateabbreviationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
