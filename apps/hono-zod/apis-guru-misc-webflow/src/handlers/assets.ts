import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PatchAssetIdSchema, PostAssetsSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/assets',
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostAssetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/assets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/assets/:assetId', sValidator('param', z.object({ assetId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/assets/:assetId', sValidator('param', z.object({ assetId: z.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/assets/:assetId',
    sValidator('param', z.object({ assetId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/assets/:assetId',
    sValidator('param', z.object({ assetId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchAssetIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
