import { Hono } from 'hono'
import {
  getCollectionsPaymentPromisesHandler,
  postCollectionsPaymentPromisesHandler,
  postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancelHandler,
  getCollectionsPaymentPromisesCollectionsPaymentPromiseIdHandler,
  postCollectionsPaymentPromisesCollectionsPaymentPromiseIdHandler,
} from '../routes'

export const collectionsPaymentPromisesHandler = new Hono()
  .get(
    '/collections_payment_promises',
    getCollectionsPaymentPromisesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections_payment_promises',
    postCollectionsPaymentPromisesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections_payment_promises/:collections-payment-promise-id/cancel',
    postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancelHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/collections_payment_promises/:collections-payment-promise-id',
    getCollectionsPaymentPromisesCollectionsPaymentPromiseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/collections_payment_promises/:collections-payment-promise-id',
    postCollectionsPaymentPromisesCollectionsPaymentPromiseIdHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
