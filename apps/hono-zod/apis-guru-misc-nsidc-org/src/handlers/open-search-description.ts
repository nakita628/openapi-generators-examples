import { Hono } from 'hono'

export const openSearchDescriptionHandler = new Hono().get('/OpenSearchDescription', (c) => { throw new Error('Not implemented') })
