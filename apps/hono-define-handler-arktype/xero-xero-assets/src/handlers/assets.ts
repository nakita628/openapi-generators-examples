import { Hono } from 'hono'
import { getAssetsHandler, postAssetsHandler, getAssetsIdHandler } from '../routes'

export const assetsHandler = new Hono()
  .get(
    '/Assets',
    getAssetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Assets',
    postAssetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Assets/:id',
    getAssetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
