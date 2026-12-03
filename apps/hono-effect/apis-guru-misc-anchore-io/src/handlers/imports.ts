import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ImagePackageManifestSchema } from '../components'

export const importsHandler = new Hono()
  .get('/imports/images', (c) => { throw new Error('Not implemented') })
  .post('/imports/images', (c) => { throw new Error('Not implemented') })
  .get(
    '/imports/images/:operation_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/imports/images/:operation_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/dockerfile',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/dockerfile',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/image_config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/image_config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/manifest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/manifest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/packages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/packages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ImagePackageManifestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/parent_manifest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/parent_manifest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
