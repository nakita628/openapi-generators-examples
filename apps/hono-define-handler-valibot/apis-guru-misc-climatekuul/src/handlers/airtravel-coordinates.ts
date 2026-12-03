import { Hono } from 'hono'
import {
  postAirtravelCoordinatesHandler,
  patchAirtravelCoordinatesConfirmCarbonOffsetHandler,
  patchAirtravelCoordinatesConfirmPaymentHandler,
  patchAirtravelCoordinatesConfirmPlantingHandler,
  patchAirtravelCoordinatesConfirmTransactionHandler,
} from '../routes'

export const airtravelCoordinatesHandler = new Hono()
  .post(
    '/airtravelCoordinates',
    postAirtravelCoordinatesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/airtravelCoordinates/confirmCarbonOffset',
    patchAirtravelCoordinatesConfirmCarbonOffsetHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/airtravelCoordinates/confirmPayment',
    patchAirtravelCoordinatesConfirmPaymentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/airtravelCoordinates/confirmPlanting',
    patchAirtravelCoordinatesConfirmPlantingHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/airtravelCoordinates/confirmTransaction',
    patchAirtravelCoordinatesConfirmTransactionHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
