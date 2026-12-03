import { Hono } from 'hono'
import { postConnectWifiHandler } from '../routes'

export const connectWifiHandler = new Hono().post(
  '/connect_wifi',
  postConnectWifiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
