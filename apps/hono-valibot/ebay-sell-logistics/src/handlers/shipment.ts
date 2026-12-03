import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateShipmentFromQuoteRequestSchema } from '../components'

export const shipmentHandler = new Hono()
  .post(
    '/shipment/create_from_shipping_quote',
    sValidator(
      'json',
      v.pipe(
        CreateShipmentFromQuoteRequestSchema,
        v.description('The create shipment from quote request.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId',
    sValidator('param', v.object({ shipmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipment/:shipmentId/cancel',
    sValidator('param', v.object({ shipmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId/download_label_file',
    sValidator('param', v.object({ shipmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
