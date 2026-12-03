import { Hono } from 'hono'
import { getStddevHandler } from '../routes'

export const stddevHandler = new Hono().get(
  '/stddev',
  getStddevHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
