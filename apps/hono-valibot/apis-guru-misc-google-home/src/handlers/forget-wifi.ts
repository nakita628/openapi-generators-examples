import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ForgetWiFiNetworkRequestSchema } from '../components'

export const forgetWifiHandler = new Hono().post(
  '/forget_wifi',
  sValidator('json', ForgetWiFiNetworkRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
