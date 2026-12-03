import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cargoHandler = new Hono()
  .get(
    '/cargo/getRoute/:origin-:destination/:fromDate/:productCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String,
          destination: Schema.String,
          fromDate: Schema.String,
          productCode: Schema.Literals([
            'FAN',
            'FCO',
            'FCP',
            'FDG',
            'FTF',
            'FUN',
            'FWN',
            'YCO',
            'YCP',
            'YDG',
            'YNB',
            'YNZ',
            'YTF',
            'YUN',
            'ZXB',
            'ZXF',
            'ZXR',
          ]),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cargo/shipmentTracking/:aWBPrefix-:aWBNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ aWBPrefix: Schema.String, aWBNumber: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
