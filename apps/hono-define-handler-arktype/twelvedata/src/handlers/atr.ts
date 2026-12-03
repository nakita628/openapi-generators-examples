import { Hono } from 'hono'
import { getAtrHandler } from '../routes'

export const atrHandler = new Hono().get(
  '/atr',
  getAtrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
