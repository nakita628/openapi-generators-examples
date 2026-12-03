import { Hono } from 'hono'
import { postForgetWifiHandler } from '../routes'

export const forgetWifiHandler = new Hono().post(
  '/forget_wifi',
  postForgetWifiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
