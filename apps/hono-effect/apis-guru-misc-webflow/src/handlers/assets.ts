import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema, PatchAssetIdSchema, PostAssetsSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/assets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostAssetsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/assets', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/assets/:assetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assets/:assetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/assets/:assetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/assets/:assetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchAssetIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
