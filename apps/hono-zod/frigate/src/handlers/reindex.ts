import { Hono } from 'hono'

export const reindexHandler = new Hono().put('/reindex', (c) => { throw new Error('Not implemented') })
