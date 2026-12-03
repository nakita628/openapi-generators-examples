import { Hono } from 'hono'
import { postPaypalUpdateOrderHandler } from '../routes'

export const paypalHandler = new Hono().post(
  '/paypal/updateOrder',
  postPaypalUpdateOrderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
