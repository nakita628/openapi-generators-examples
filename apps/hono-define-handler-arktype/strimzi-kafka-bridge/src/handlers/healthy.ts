import { Hono } from 'hono'
import { getHealthyHandler } from '../routes'

export const healthyHandler = new Hono().get(
  '/healthy',
  getHealthyHandler(async (c) => { throw new Error('Not implemented') }),
)
