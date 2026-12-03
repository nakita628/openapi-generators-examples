import { Hono } from 'hono'

export const engineManifestHandler = new Hono().get('/engine_manifest', (c) => { throw new Error('Not implemented') })
