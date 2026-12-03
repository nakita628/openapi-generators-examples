import { Hono } from 'hono'
import {
  getStacksHandler,
  postStacksHandler,
  deleteStacksHandler,
  getStacksIdHandler,
  putStacksIdHandler,
  deleteStacksIdHandler,
  deleteStacksIdAssetsAssetIdHandler,
} from '../routes'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    getStacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks',
    postStacksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stacks',
    deleteStacksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stacks/:id',
    getStacksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stacks/:id',
    putStacksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stacks/:id',
    deleteStacksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stacks/:id/assets/:assetId',
    deleteStacksIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
