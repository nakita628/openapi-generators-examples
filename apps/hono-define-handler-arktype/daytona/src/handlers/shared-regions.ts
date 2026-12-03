import { Hono } from 'hono'
import { getSharedRegionsHandler } from '../routes'

export const sharedRegionsHandler = new Hono().get(
  '/shared-regions',
  getSharedRegionsHandler(async (c) => { throw new Error('Not implemented') }),
)
