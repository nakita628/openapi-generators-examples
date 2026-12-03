import { Hono } from 'hono'
import {
  getMetafieldsIndexHandler,
  postMetafieldsIndexHandler,
  getMetafieldsIdIndexHandler,
  putMetafieldsIdIndexHandler,
  deleteMetafieldsIdIndexHandler,
  patchMetafieldsIdIndexHandler,
} from '../routes'

export const metafieldsHandler = new Hono()
  .get(
    '/metafields/',
    getMetafieldsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metafields/',
    postMetafieldsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metafields/:id/',
    getMetafieldsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/metafields/:id/',
    putMetafieldsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metafields/:id/',
    deleteMetafieldsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/metafields/:id/',
    patchMetafieldsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
