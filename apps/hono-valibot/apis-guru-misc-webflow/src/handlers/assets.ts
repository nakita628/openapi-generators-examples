import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PatchAssetIdSchema, PostAssetsSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/assets',
    sValidator('query', v.partial(v.object({ nextToken: v.string(), maxResults: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostAssetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/assets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/assets/:assetId', sValidator('param', v.object({ assetId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/assets/:assetId', sValidator('param', v.object({ assetId: v.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/assets/:assetId',
    sValidator('param', v.object({ assetId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/assets/:assetId',
    sValidator('param', v.object({ assetId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchAssetIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
