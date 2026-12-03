import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PredictorSettingModelSchema } from '../components'

export const predictorSettingsHandler = new Hono()
  .get(
    '/predictor_settings',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictor_settings/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/predictor_settings/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/predictor_settings/:scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PredictorSettingModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
