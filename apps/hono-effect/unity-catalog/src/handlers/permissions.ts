import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SecurableTypeSchema, UpdatePermissionsSchema } from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/permissions/:securable_type/:full_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ securable_type: SecurableTypeSchema, full_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ principal: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:securable_type/:full_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ securable_type: SecurableTypeSchema, full_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePermissionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
