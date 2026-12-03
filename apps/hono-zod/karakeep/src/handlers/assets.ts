import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AssetIdSchema } from '../components'

export const assetsHandler = new Hono()
  .post(
    '/assets',
    sValidator('form', z.object({ file: z.file().meta({ description: 'File to be uploaded' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/assets/:assetId', sValidator('param', z.object({ assetId: AssetIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/assets/:assetId/signed-url',
    sValidator('param', z.object({ assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
