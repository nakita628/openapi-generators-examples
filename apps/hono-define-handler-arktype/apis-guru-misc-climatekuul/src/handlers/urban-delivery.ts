import { Hono } from 'hono'
import {
  postUrbanDeliveryHandler,
  patchUrbanDeliveryConfirmCarbonOffsetHandler,
  patchUrbanDeliveryConfirmPaymentHandler,
  patchUrbanDeliveryConfirmPlantingHandler,
  patchUrbanDeliveryConfirmTransactionHandler,
} from '../routes'

export const urbanDeliveryHandler = new Hono()
  .post(
    '/urbanDelivery',
    postUrbanDeliveryHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/urbanDelivery/confirmCarbonOffset',
    patchUrbanDeliveryConfirmCarbonOffsetHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/urbanDelivery/confirmPayment',
    patchUrbanDeliveryConfirmPaymentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/urbanDelivery/confirmPlanting',
    patchUrbanDeliveryConfirmPlantingHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/urbanDelivery/confirmTransaction',
    patchUrbanDeliveryConfirmTransactionHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
