import { Hono } from 'hono'
import { getSessionHandler } from '../routes'

export const sessionHandler = new Hono().get(
  '/session',
  getSessionHandler(async (c) => { throw new Error('Not implemented') }),
)
