import { Hono } from 'hono'
import {
  postInternationalStandingOrderConsentsHandler,
  getInternationalStandingOrderConsentsConsentIdHandler,
} from '../routes'

export const internationalStandingOrderConsentsHandler = new Hono()
  .post(
    '/international-standing-order-consents',
    postInternationalStandingOrderConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-standing-order-consents/:ConsentId',
    getInternationalStandingOrderConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
