import { Hono } from 'hono'

export const restErrorHandlingHandler = new Hono().post('/rest-error-handling', (c) => { throw new Error('Not implemented') })
