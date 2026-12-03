import { Hono } from 'hono'

export const genesisHandler = new Hono().get('/genesis', (c) => { throw new Error('Not implemented') })
