import { Hono } from 'hono'
import {
  getCounterpartiesHandler,
  getCounterpartiesCountriesHandler,
  getCounterpartiesFieldsHandler,
  patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdHandler,
} from '../routes'

export const counterpartiesHandler = new Hono()
  .get(
    '/counterparties',
    getCounterpartiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/counterparties/countries',
    getCounterpartiesCountriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/counterparties/fields',
    getCounterpartiesFieldsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/counterparties/:counterparty_id/payment-methods/:payment_method_id',
    patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
