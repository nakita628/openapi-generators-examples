import { Hono } from 'hono'

export const resolutionsHandler = new Hono().get('/resolutions', (c) => { throw new Error('Not implemented') })
