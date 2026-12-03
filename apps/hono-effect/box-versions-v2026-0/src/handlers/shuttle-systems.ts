import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShuttleSystemCreateRequestSchema, ShuttleSystemUpdateRequestSchema } from '../components'

export const shuttleSystemsHandler = new Hono()
  .get(
    '/shuttle_systems',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_systems',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShuttleSystemCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_systems/:shuttle_system_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_systems/:shuttle_system_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShuttleSystemUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_systems/:shuttle_system_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_systems/:shuttle_system_id/issue_registration_token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
