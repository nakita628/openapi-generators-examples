import { Hono } from 'hono'
import {
  postV2CheckoutOrdersHandler,
  getV2CheckoutOrdersIdHandler,
  patchV2CheckoutOrdersIdHandler,
  postV2CheckoutOrdersIdConfirmPaymentSourceHandler,
  postV2CheckoutOrdersIdAuthorizeHandler,
  postV2CheckoutOrdersIdCaptureHandler,
  postV2CheckoutOrdersIdTrackHandler,
  patchV2CheckoutOrdersIdTrackersTrackerIdHandler,
  postV2CheckoutOrdersOrderUpdateCallbackHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/checkout/orders',
    postV2CheckoutOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/checkout/orders/:id',
    getV2CheckoutOrdersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/checkout/orders/:id',
    patchV2CheckoutOrdersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/checkout/orders/:id/confirm-payment-source',
    postV2CheckoutOrdersIdConfirmPaymentSourceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/checkout/orders/:id/authorize',
    postV2CheckoutOrdersIdAuthorizeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/checkout/orders/:id/capture',
    postV2CheckoutOrdersIdCaptureHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/checkout/orders/:id/track',
    postV2CheckoutOrdersIdTrackHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/checkout/orders/:id/trackers/:tracker_id',
    patchV2CheckoutOrdersIdTrackersTrackerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/checkout/orders/order-update-callback',
    postV2CheckoutOrdersOrderUpdateCallbackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
