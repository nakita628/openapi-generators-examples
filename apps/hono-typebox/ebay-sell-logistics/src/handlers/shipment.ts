import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateShipmentFromQuoteRequestSchema } from '../components'

export const shipmentHandler = new Hono()
  .post(
    '/shipment/create_from_shipping_quote',
    tbValidator('json', CreateShipmentFromQuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId',
    tbValidator('param', Type.Object({ shipmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipment/:shipmentId/cancel',
    tbValidator('param', Type.Object({ shipmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId/download_label_file',
    tbValidator('param', Type.Object({ shipmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
