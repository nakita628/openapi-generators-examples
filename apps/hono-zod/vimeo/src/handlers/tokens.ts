import { Hono } from 'hono'

export const tokensHandler = new Hono().delete('/tokens', (c) => { throw new Error('Not implemented') })
