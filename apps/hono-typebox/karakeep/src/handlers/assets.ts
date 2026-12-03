import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AssetIdSchema } from '../components'

export const assetsHandler = new Hono()
  .post(
    '/assets',
    tbValidator('form', Type.Object({ file: Type.String({ description: 'File to be uploaded' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/assets/:assetId', tbValidator('param', Type.Object({ assetId: AssetIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/assets/:assetId/signed-url',
    tbValidator('param', Type.Object({ assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
