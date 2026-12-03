import { Hono } from 'hono'
import { postApplePaySessionsHandler } from '../routes'

export const applePayHandler = new Hono().post(
  '/applePay/sessions',
  postApplePaySessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
