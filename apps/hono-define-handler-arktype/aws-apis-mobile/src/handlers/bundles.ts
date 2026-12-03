import { Hono } from 'hono'
import { getBundlesBundleIdHandler, postBundlesBundleIdHandler, getBundlesHandler } from '../routes'

export const bundlesHandler = new Hono()
  .get(
    '/bundles/:bundleId',
    getBundlesBundleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bundles/:bundleId',
    postBundlesBundleIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bundles',
    getBundlesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
