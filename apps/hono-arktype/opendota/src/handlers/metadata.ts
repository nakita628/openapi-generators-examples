import { Hono } from 'hono'

export const metadataHandler = new Hono().get('/metadata', (c) => { throw new Error('Not implemented') })
