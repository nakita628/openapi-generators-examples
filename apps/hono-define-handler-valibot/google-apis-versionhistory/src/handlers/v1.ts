import { Hono } from 'hono'
import {
  getV1ParentChannelsHandler,
  getV1ParentPlatformsHandler,
  getV1ParentReleasesHandler,
  getV1ParentVersionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:parent/channels',
    getV1ParentChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/platforms',
    getV1ParentPlatformsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/releases',
    getV1ParentReleasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/versions',
    getV1ParentVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
