import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ForgetWiFiNetworkRequestSchema } from '../components'

export const forgetWifiHandler = new Hono().post(
  '/forget_wifi',
  tbValidator('json', ForgetWiFiNetworkRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
