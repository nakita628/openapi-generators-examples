import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { WannabeAddonBillingSchema } from '../components'

export const vendorHandler = new Hono()
  .post('/vendor//addons', (c) => { throw new Error('Not implemented') })
  .get(
    '/vendor//apps/:addonId/logscollector',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps/:addonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vendor/apps/:addonId/consumptions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WannabeAddonBillingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          plan_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
