import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cargoHandler = new Hono()
  .get(
    '/cargo/getRoute/:origin-:destination/:fromDate/:productCode',
    tbValidator(
      'param',
      Type.Object({
        origin: Type.String(),
        destination: Type.String(),
        fromDate: Type.String(),
        productCode: Type.Union([
          Type.Literal('FAN'),
          Type.Literal('FCO'),
          Type.Literal('FCP'),
          Type.Literal('FDG'),
          Type.Literal('FTF'),
          Type.Literal('FUN'),
          Type.Literal('FWN'),
          Type.Literal('YCO'),
          Type.Literal('YCP'),
          Type.Literal('YDG'),
          Type.Literal('YNB'),
          Type.Literal('YNZ'),
          Type.Literal('YTF'),
          Type.Literal('YUN'),
          Type.Literal('ZXB'),
          Type.Literal('ZXF'),
          Type.Literal('ZXR'),
        ]),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cargo/shipmentTracking/:aWBPrefix-:aWBNumber',
    tbValidator('param', Type.Object({ aWBPrefix: Type.String(), aWBNumber: Type.String() })),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
