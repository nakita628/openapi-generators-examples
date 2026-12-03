import { Hono } from 'hono'

export const translationsShaHandler = new Hono().get('/translations.sha', (c) => { throw new Error('Not implemented') })
