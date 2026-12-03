import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateShipmentFromQuoteRequestSchema } from '../components'

export const shipmentHandler = new Hono()
  .post(
    '/shipment/create_from_shipping_quote',
    sValidator(
      'json',
      CreateShipmentFromQuoteRequestSchema.meta({
        description: 'The create shipment from quote request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId',
    sValidator('param', z.object({ shipmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipment/:shipmentId/cancel',
    sValidator('param', z.object({ shipmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId/download_label_file',
    sValidator('param', z.object({ shipmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
