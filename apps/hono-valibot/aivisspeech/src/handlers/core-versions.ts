import { Hono } from 'hono'

export const coreVersionsHandler = new Hono().get('/core_versions', (c) => { throw new Error('Not implemented') })
