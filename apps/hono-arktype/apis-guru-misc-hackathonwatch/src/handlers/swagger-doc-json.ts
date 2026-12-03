import { Hono } from 'hono'

export const swaggerDocJsonHandler = new Hono().get('/swagger_doc.json', (c) => { throw new Error('Not implemented') })
