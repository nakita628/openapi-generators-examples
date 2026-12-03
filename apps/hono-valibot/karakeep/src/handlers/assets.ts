import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AssetIdSchema } from '../components'

export const assetsHandler = new Hono()
  .post(
    '/assets',
    sValidator('form', v.object({ file: v.pipe(v.file(), v.description('File to be uploaded')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/assets/:assetId', sValidator('param', v.object({ assetId: AssetIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/assets/:assetId/signed-url',
    sValidator('param', v.object({ assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
