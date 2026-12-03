import { Hono } from 'hono'

export const scanWifiHandler = new Hono().post('/scan_wifi', (c) => { throw new Error('Not implemented') })
