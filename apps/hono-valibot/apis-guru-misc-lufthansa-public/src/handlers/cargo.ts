import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cargoHandler = new Hono()
  .get(
    '/cargo/getRoute/:origin-:destination/:fromDate/:productCode',
    sValidator(
      'param',
      v.object({
        origin: v.string(),
        destination: v.string(),
        fromDate: v.string(),
        productCode: v.picklist([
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
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cargo/shipmentTracking/:aWBPrefix-:aWBNumber',
    sValidator('param', v.object({ aWBPrefix: v.string(), aWBNumber: v.string() })),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
