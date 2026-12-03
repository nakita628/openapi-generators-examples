import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cabinClass: Schema.optionalKey(Schema.String),
          tierCode: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flightNumber: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          date: Schema.String,
          cabinClass: Schema.String,
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
