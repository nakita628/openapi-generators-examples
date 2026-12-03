import { Hono } from 'hono'
import {
  getAssetsHandler,
  postAssetsHandler,
  getAssetsIdHandler,
  deleteAssetsIdHandler,
} from '../routes'

export const assetsHandler = new Hono()
  .get(
    '/assets',
    getAssetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets',
    postAssetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id',
    getAssetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets/:id',
    deleteAssetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
