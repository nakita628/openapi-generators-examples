import { Hono } from 'hono'
import {
  getPlatformHandler,
  getPlatformPlatformIdHandler,
  getPlatformPlatformIdRegionHandler,
} from '../routes'

export const platformHandler = new Hono()
  .get(
    '/platform',
    getPlatformHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/:platformId',
    getPlatformPlatformIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/:platformId/region',
    getPlatformPlatformIdRegionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
