import { Hono } from 'hono'

export const operationHandler = new Hono().post('/operation', (c) => { throw new Error('Not implemented') })
