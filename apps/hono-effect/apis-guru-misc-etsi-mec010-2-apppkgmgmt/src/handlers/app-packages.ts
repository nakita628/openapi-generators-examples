import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AppPkgInfoModificationsSchema, CreateAppPkgSchema } from '../components'

export const appPackagesHandler = new Hono()
  .get(
    '/app_packages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          all_fields: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          exclude_fields: Schema.optionalKey(Schema.String),
          exclude_default: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app_packages',
    sValidator('json', Schema.toStandardSchemaV1(CreateAppPkgSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app_packages/:appPkgId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/app_packages/:appPkgId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppPkgInfoModificationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/appd',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          all_fields: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          exclude_fields: Schema.optionalKey(Schema.String),
          exclude_default: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/package_content',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app_packages/:appPkgId/package_content',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
