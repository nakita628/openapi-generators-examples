import { Hono } from 'hono'
import { getTrimaHandler } from '../routes'

export const trimaHandler = new Hono().get(
  '/trima',
  getTrimaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
