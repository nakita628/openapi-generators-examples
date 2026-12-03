import { Hono } from 'hono'
import {
  postEcommerceDeliveryHandler,
  patchEcommerceDeliveryConfirmCarbonOffsetHandler,
  patchEcommerceDeliveryConfirmPaymentHandler,
  patchEcommerceDeliveryConfirmPlantingHandler,
  patchEcommerceDeliveryConfirmTransactionHandler,
} from '../routes'

export const ecommerceDeliveryHandler = new Hono()
  .post(
    '/ecommerceDelivery',
    postEcommerceDeliveryHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ecommerceDelivery/confirmCarbonOffset',
    patchEcommerceDeliveryConfirmCarbonOffsetHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ecommerceDelivery/confirmPayment',
    patchEcommerceDeliveryConfirmPaymentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ecommerceDelivery/confirmPlanting',
    patchEcommerceDeliveryConfirmPlantingHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ecommerceDelivery/confirmTransaction',
    patchEcommerceDeliveryConfirmTransactionHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
