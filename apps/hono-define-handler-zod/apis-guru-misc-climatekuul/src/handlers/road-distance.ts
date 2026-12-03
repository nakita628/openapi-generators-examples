import { Hono } from 'hono'
import {
  postRoadDistanceHandler,
  patchRoadDistanceConfirmCarbonOffsetHandler,
  patchRoadDistanceConfirmPaymentHandler,
  patchRoadDistanceConfirmPlantingHandler,
  patchRoadDistanceConfirmTransactionHandler,
} from '../routes'

export const roadDistanceHandler = new Hono()
  .post(
    '/roadDistance',
    postRoadDistanceHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roadDistance/confirmCarbonOffset',
    patchRoadDistanceConfirmCarbonOffsetHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roadDistance/confirmPayment',
    patchRoadDistanceConfirmPaymentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roadDistance/confirmPlanting',
    patchRoadDistanceConfirmPlantingHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roadDistance/confirmTransaction',
    patchRoadDistanceConfirmTransactionHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
