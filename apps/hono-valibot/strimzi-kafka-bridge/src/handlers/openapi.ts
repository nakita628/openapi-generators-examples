import { Hono } from 'hono'

export const openapiHandler = new Hono().get('/openapi', (c) => { throw new Error('Not implemented') }).get('/openapi/v3', (c) => { throw new Error('Not implemented') })
