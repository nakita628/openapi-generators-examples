import { Hono } from 'hono'

export const tagsHandler = new Hono().get('/tags', (c) => { throw new Error('Not implemented') })
