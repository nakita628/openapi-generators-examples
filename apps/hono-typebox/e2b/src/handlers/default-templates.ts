import { Hono } from 'hono'

export const defaultTemplatesHandler = new Hono().get('/default-templates', (c) => { throw new Error('Not implemented') })
