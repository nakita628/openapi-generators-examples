import { Hono } from 'hono'

export const iconPngHandler = new Hono().get('/icon.png', (c) => { throw new Error('Not implemented') })
