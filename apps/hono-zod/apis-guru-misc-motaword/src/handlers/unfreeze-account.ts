import { Hono } from 'hono'

export const unfreezeAccountHandler = new Hono().post('/unfreeze-account', (c) => { throw new Error('Not implemented') })
