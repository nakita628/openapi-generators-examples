import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ConnecttoWiFiNetworkRequestSchema } from '../components'

export const connectWifiHandler = new Hono().post(
  '/connect_wifi',
  sValidator('json', ConnecttoWiFiNetworkRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
