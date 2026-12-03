import { Hono } from 'hono'

export const kycHandler = new Hono().get('/kyc', (c) => { throw new Error('Not implemented') })
