import { Hono } from 'hono'

export const schemaHandler = new Hono().get('/schema/ibl.json', (c) => { throw new Error('Not implemented') })
