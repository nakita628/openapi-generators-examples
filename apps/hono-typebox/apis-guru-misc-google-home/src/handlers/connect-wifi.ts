import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ConnecttoWiFiNetworkRequestSchema } from '../components'

export const connectWifiHandler = new Hono().post(
  '/connect_wifi',
  tbValidator('json', ConnecttoWiFiNetworkRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
