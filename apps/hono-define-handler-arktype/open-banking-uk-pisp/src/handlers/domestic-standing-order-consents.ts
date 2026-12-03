import { Hono } from 'hono'
import {
  postDomesticStandingOrderConsentsHandler,
  getDomesticStandingOrderConsentsConsentIdHandler,
} from '../routes'

export const domesticStandingOrderConsentsHandler = new Hono()
  .post(
    '/domestic-standing-order-consents',
    postDomesticStandingOrderConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-standing-order-consents/:ConsentId',
    getDomesticStandingOrderConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
