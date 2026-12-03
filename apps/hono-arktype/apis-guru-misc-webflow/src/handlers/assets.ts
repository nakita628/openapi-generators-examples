import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PatchAssetIdSchema, PostAssetsSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/assets',
    sValidator('query', type({ 'nextToken?': 'string', 'maxResults?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostAssetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/assets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/assets/:assetId', sValidator('param', type({ assetId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/assets/:assetId', sValidator('param', type({ assetId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/assets/:assetId',
    sValidator('param', type({ assetId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/assets/:assetId',
    sValidator('param', type({ assetId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchAssetIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
