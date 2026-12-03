import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConnecttoWiFiNetworkRequestSchema } from '../components'

export const connectWifiHandler = new Hono().post(
  '/connect_wifi',
  sValidator('json', Schema.toStandardSchemaV1(ConnecttoWiFiNetworkRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
