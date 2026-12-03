import { Hono } from 'hono'

export const sharedRegionsHandler = new Hono().get('/shared-regions', (c) => { throw new Error('Not implemented') })
