import { Hono } from 'hono'
import { getWarmupHandler } from '../routes'

export const warmupHandler = new Hono().get(
  '/warmup',
  getWarmupHandler(async (c) => { throw new Error('Not implemented') }),
)
