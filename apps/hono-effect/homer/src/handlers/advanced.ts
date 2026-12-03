import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { GlobalSettingUpsertSchema } from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'filter[category]': Schema.optionalKey(Schema.String),
          'filter[param]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advanced',
    sValidator('json', Schema.toStandardSchemaV1(GlobalSettingUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advanced/:guid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/advanced/:guid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GlobalSettingUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/advanced/:guid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
