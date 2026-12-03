import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateShipmentFromQuoteRequestSchema } from '../components'

export const shipmentHandler = new Hono()
  .post(
    '/shipment/create_from_shipping_quote',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateShipmentFromQuoteRequestSchema.annotate({
          description: 'The create shipment from quote request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipment/:shipmentId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId/download_label_file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
