import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const countryHandler = new Hono()
  .get(
    '/:country',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, region: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ country: Schema.String, region: Schema.String, district: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          region: Schema.String,
          district: Schema.String,
          ward: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward/:street',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          region: Schema.String,
          district: Schema.String,
          ward: Schema.String,
          street: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
