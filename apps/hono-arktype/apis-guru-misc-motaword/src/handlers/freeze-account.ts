import { Hono } from 'hono'

export const freezeAccountHandler = new Hono().post('/freeze-account', (c) => { throw new Error('Not implemented') })
