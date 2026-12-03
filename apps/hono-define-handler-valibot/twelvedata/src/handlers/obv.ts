import { Hono } from 'hono'
import { getObvHandler } from '../routes'

export const obvHandler = new Hono().get(
  '/obv',
  getObvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
