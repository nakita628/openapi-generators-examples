import { Hono } from 'hono'
import { getPortingHandler } from '../routes'

export const portingHandler = new Hono().get(
  '/porting',
  getPortingHandler(async (c) => { throw new Error('Not implemented') }),
)
