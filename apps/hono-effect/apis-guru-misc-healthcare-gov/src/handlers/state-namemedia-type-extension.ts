import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const stateNamemediaTypeExtensionHandler = new Hono().get(
  '/:stateName:mediaTypeExtension',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), stateName: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
