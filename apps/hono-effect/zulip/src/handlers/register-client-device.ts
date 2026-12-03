import { Hono } from 'hono'

export const registerClientDeviceHandler = new Hono().post('/register_client_device', (c) => { throw new Error('Not implemented') })
