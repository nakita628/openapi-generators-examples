import { Hono } from 'hono'
import { getRvolHandler } from '../routes'

export const rvolHandler = new Hono().get(
  '/rvol',
  getRvolHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
