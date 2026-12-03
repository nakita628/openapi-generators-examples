import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cargoHandler = new Hono()
  .get(
    '/cargo/getRoute/:origin-:destination/:fromDate/:productCode',
    sValidator(
      'param',
      z.object({
        origin: z.string(),
        destination: z.string(),
        fromDate: z.string(),
        productCode: z.enum([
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
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cargo/shipmentTracking/:aWBPrefix-:aWBNumber',
    sValidator('param', z.object({ aWBPrefix: z.string(), aWBNumber: z.string() })),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
