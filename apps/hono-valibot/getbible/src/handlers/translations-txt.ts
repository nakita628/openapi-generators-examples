import { Hono } from 'hono'

export const translationsTxtHandler = new Hono().get('/translations.txt', (c) => { throw new Error('Not implemented') })
