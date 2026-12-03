import { Hono } from 'hono'
import {
  getBundlesHandler,
  postBundlesHandler,
  getBundlesIdHandler,
  deleteBundlesIdHandler,
  patchBundlesIdHandler,
  postBundlesIdShareHandler,
} from '../routes'

export const bundlesHandler = new Hono()
  .get(
    '/bundles',
    getBundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bundles',
    postBundlesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bundles/:id',
    getBundlesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bundles/:id',
    deleteBundlesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/bundles/:id',
    patchBundlesIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bundles/:id/share',
    postBundlesIdShareHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
