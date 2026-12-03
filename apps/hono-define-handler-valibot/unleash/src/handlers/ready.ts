import { Hono } from 'hono'
import { getReadyHandler } from '../routes'

export const readyHandler = new Hono().get(
  '/ready',
  getReadyHandler(async (c) => { throw new Error('Not implemented') }),
)
