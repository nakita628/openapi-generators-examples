import { Hono } from 'hono'

export const attributeTypeListJsonHandler = new Hono().get('/attribute.type.list.json', (c) => { throw new Error('Not implemented') })
