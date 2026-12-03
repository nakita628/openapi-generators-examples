import { Hono } from 'hono'

export const multipleResponsesHandler = new Hono().get('/multiple-responses/object', (c) => { throw new Error('Not implemented') })
