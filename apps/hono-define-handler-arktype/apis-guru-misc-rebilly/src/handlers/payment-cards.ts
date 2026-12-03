import { Hono } from 'hono'
import {
  getPaymentCardsHandler,
  postPaymentCardsHandler,
  getPaymentCardsIdHandler,
  putPaymentCardsIdHandler,
  patchPaymentCardsIdHandler,
  postPaymentCardsIdDeactivationHandler,
} from '../routes'

export const paymentCardsHandler = new Hono()
  .get(
    '/payment-cards',
    getPaymentCardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment-cards',
    postPaymentCardsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment-cards/:id',
    getPaymentCardsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/payment-cards/:id',
    putPaymentCardsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/payment-cards/:id',
    patchPaymentCardsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment-cards/:id/deactivation',
    postPaymentCardsIdDeactivationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
