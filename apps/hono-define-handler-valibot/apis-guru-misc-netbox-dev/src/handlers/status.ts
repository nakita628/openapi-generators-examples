import { Hono } from 'hono'
import { getStatusIndexHandler } from '../routes'

export const statusHandler = new Hono().get(
  '/status/',
  getStatusIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
