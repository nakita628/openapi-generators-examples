import { Hono } from 'hono'

export const openapiJsonHandler = new Hono().get('/openapi.json', (c) => { throw new Error('Not implemented') })
