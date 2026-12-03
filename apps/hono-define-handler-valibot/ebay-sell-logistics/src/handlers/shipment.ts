import { Hono } from 'hono'
import {
  postShipmentCreateFromShippingQuoteHandler,
  getShipmentShipmentIdHandler,
  postShipmentShipmentIdCancelHandler,
  getShipmentShipmentIdDownloadLabelFileHandler,
} from '../routes'

export const shipmentHandler = new Hono()
  .post(
    '/shipment/create_from_shipping_quote',
    postShipmentCreateFromShippingQuoteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipment/:shipmentId',
    getShipmentShipmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shipment/:shipmentId/cancel',
    postShipmentShipmentIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipment/:shipmentId/download_label_file',
    getShipmentShipmentIdDownloadLabelFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
