import { Hono } from 'hono'

export const categoriesHandler = new Hono().get('/categories', (c) => { throw new Error('Not implemented') })
