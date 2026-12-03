import { Hono } from 'hono'

export const productFieldsJsonHandler = new Hono().get('/product.fields.json', (c) => { throw new Error('Not implemented') })
