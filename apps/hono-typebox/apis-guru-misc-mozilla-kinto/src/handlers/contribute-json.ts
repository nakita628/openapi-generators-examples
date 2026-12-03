import { Hono } from 'hono'

export const contributeJsonHandler = new Hono().get('/contribute.json', (c) => { throw new Error('Not implemented') })
