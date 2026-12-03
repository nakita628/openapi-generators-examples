import { Hono } from 'hono'
import { getV1beta1ParentDeliveryDataHandler } from '../routes'

export const v1beta1Handler = new Hono().get(
  '/v1beta1/:parent/deliveryData',
  getV1beta1ParentDeliveryDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
