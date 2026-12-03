import { Hono } from 'hono'
import { getIchimokuHandler } from '../routes'

export const ichimokuHandler = new Hono().get(
  '/ichimoku',
  getIchimokuHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
