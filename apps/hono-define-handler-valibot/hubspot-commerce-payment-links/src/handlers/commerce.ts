import { Hono } from 'hono'
import {
  getCommercePaymentLinks202609PaymentLinksHandler,
  postCommercePaymentLinks202609PaymentLinksHandler,
  getCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler,
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler,
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler,
} from '../routes'

export const commerceHandler = new Hono()
  .get(
    '/commerce/payment-links/2026-09/payment-links',
    getCommercePaymentLinks202609PaymentLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commerce/payment-links/2026-09/payment-links',
    postCommercePaymentLinks202609PaymentLinksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    getCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
