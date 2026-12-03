import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SettingThresholdModelPatchSchema } from '../components'

export const thresholdSettingsHandler = new Hono()
  .get(
    '/threshold_settings',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/threshold_settings/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/threshold_settings/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/threshold_settings/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SettingThresholdModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
