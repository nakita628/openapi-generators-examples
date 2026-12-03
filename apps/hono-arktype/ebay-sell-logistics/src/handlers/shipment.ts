import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateShipmentFromQuoteRequestSchema } from '../components'

export const shipmentHandler = new Hono()
  .post(
    '/shipment/create_from_shipping_quote',
    sValidator(
      'json',
      CreateShipmentFromQuoteRequestSchema.describe('The create shipment from quote request.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipment/:shipmentId', sValidator('param', type({ shipmentId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/shipment/:shipmentId/cancel',
    sValidator('param', type({ shipmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId/download_label_file',
    sValidator('param', type({ shipmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
