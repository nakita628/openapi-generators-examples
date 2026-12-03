import { Hono } from 'hono'
import {
  postAirtravelMultilegHandler,
  patchAirtravelMultilegConfirmCarbonOffsetHandler,
  patchAirtravelMultilegConfirmPaymentHandler,
  patchAirtravelMultilegConfirmPlantingHandler,
  patchAirtravelMultilegConfirmTransactionHandler,
} from '../routes'

export const airtravelMultilegHandler = new Hono()
  .post(
    '/airtravelMultileg',
    postAirtravelMultilegHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/airtravelMultileg/confirmCarbonOffset',
    patchAirtravelMultilegConfirmCarbonOffsetHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/airtravelMultileg/confirmPayment',
    patchAirtravelMultilegConfirmPaymentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/airtravelMultileg/confirmPlanting',
    patchAirtravelMultilegConfirmPlantingHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/airtravelMultileg/confirmTransaction',
    patchAirtravelMultilegConfirmTransactionHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
