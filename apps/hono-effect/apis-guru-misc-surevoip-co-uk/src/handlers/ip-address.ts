import { Hono } from 'hono'

export const ipAddressHandler = new Hono().get('/ip-address', (c) => { throw new Error('Not implemented') })
