import { Hono } from 'hono'

export const specificationOpenapiv3Handler = new Hono().get('/specification_openapiv3', (c) => { throw new Error('Not implemented') })
