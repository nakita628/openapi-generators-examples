import { Hono } from 'hono'

export const reauthenticateHandler = new Hono().post('/reauthenticate', (c) => { throw new Error('Not implemented') })
