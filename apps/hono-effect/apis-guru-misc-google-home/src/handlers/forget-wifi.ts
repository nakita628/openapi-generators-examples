import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ForgetWiFiNetworkRequestSchema } from '../components'

export const forgetWifiHandler = new Hono().post(
  '/forget_wifi',
  sValidator('json', Schema.toStandardSchemaV1(ForgetWiFiNetworkRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
