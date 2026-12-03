import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NativeServiceNameSchema } from '../components'

export const nativeTriggersHandler = new Hono().post(
  '/native_triggers/:service_name/w/:workspace_id/webhook/:internal_id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        service_name: NativeServiceNameSchema,
        workspace_id: Schema.String,
        internal_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
  (c) => { throw new Error('Not implemented') },
)
