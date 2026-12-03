import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pageNamemediaTypeExtensionHandler = new Hono().get(
  '/:pageName:mediaTypeExtension',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
