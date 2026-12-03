import { Hono } from 'hono'
import {
  postPaymentLinksHandler,
  getPaymentLinksLinkIdHandler,
  patchPaymentLinksLinkIdHandler,
} from '../routes'

export const paymentLinksHandler = new Hono()
  .post(
    '/paymentLinks',
    postPaymentLinksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentLinks/:linkId',
    getPaymentLinksLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/paymentLinks/:linkId',
    patchPaymentLinksLinkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
