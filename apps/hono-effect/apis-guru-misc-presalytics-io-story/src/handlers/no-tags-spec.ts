import { Hono } from 'hono'

export const noTagsSpecHandler = new Hono().get('/no_tags_spec', (c) => { throw new Error('Not implemented') })
