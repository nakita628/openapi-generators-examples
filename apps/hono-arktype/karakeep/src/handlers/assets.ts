import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssetIdSchema } from '../components'

export const assetsHandler = new Hono()
  .post(
    '/assets',
    sValidator('form', type({ file: type('File').describe('File to be uploaded') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/assets/:assetId', sValidator('param', type({ assetId: AssetIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/assets/:assetId/signed-url',
    sValidator('param', type({ assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
