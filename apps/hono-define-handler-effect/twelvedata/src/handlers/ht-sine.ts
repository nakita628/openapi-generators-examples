import { Hono } from 'hono'
import { getHtSineHandler } from '../routes'

export const htSineHandler = new Hono().get(
  '/ht_sine',
  getHtSineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
