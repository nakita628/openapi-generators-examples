import { Hono } from 'hono'
import {
  getV1PaymentLinksHandler,
  postV1PaymentLinksHandler,
  getV1PaymentLinksLinkIdHandler,
  putV1PaymentLinksLinkIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    getV1PaymentLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-links',
    postV1PaymentLinksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-links/:linkId',
    getV1PaymentLinksLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payment-links/:linkId',
    putV1PaymentLinksLinkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
