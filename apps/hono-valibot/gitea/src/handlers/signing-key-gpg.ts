import { Hono } from 'hono'

export const signingKeyGpgHandler = new Hono().get('/signing-key.gpg', (c) => { throw new Error('Not implemented') })
