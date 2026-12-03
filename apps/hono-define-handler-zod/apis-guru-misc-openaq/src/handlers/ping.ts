import { Hono } from 'hono'
import { getPingHandler } from '../routes'

export const pingHandler = new Hono().get(
  '/ping',
  getPingHandler(async (c) => { throw new Error('Not implemented') }),
)
