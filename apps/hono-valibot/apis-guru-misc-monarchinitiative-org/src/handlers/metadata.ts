import { Hono } from 'hono'

export const metadataHandler = new Hono().get('/metadata/datasets', (c) => { throw new Error('Not implemented') })
