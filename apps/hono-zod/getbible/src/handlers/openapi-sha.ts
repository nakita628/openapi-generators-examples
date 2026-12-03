import { Hono } from 'hono'

export const openapiShaHandler = new Hono().get('/openapi.sha', (c) => { throw new Error('Not implemented') })
