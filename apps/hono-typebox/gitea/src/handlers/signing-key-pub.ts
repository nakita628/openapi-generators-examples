import { Hono } from 'hono'

export const signingKeyPubHandler = new Hono().get('/signing-key.pub', (c) => { throw new Error('Not implemented') })
