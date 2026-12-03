import { Hono } from 'hono'
import {
  postDomesticVrpsHandler,
  getDomesticVrpsDomesticVRPIdHandler,
  getDomesticVrpsDomesticVRPIdPaymentDetailsHandler,
} from '../routes'

export const domesticVrpsHandler = new Hono()
  .post(
    '/domestic-vrps',
    postDomesticVrpsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-vrps/:DomesticVRPId',
    getDomesticVrpsDomesticVRPIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-vrps/:DomesticVRPId/payment-details',
    getDomesticVrpsDomesticVRPIdPaymentDetailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
