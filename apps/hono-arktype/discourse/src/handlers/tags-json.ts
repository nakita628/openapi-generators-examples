import { Hono } from 'hono'

export const tagsJsonHandler = new Hono().get('/tags.json', (c) => { throw new Error('Not implemented') })
