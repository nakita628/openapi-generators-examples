import { Hono } from 'hono'

export const translationsJsonHandler = new Hono().get('/translations.json', (c) => { throw new Error('Not implemented') })
