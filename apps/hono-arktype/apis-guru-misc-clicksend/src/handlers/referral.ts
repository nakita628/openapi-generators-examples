import { Hono } from 'hono'

export const referralHandler = new Hono().get('/referral/accounts', (c) => { throw new Error('Not implemented') })
