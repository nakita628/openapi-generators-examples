import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AssetIdSchema } from '../components'

export const assetsHandler = new Hono()
  .post(
    '/assets',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'File to be uploaded' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:assetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ assetId: AssetIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:assetId/signed-url',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ assetId: AssetIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
