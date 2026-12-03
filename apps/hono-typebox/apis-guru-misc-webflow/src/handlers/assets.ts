import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PatchAssetIdSchema, PostAssetsSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/assets',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostAssetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/assets', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/assets/:assetId', tbValidator('param', Type.Object({ assetId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/assets/:assetId',
    tbValidator('param', Type.Object({ assetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/assets/:assetId',
    tbValidator('param', Type.Object({ assetId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/assets/:assetId',
    tbValidator('param', Type.Object({ assetId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchAssetIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
