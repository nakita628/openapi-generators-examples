import { Hono } from 'hono'

export const userExtensionsHandler = new Hono().get('/user-extensions', (c) => { throw new Error('Not implemented') })
