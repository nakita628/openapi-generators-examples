import { Hono } from 'hono'
import {
  getV1AssetsHandler,
  getV1NameHandler,
  getV1NameAssetsHandler,
  getV1NameLikedassetsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/assets',
    getV1AssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/assets',
    getV1NameAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/likedassets',
    getV1NameLikedassetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
