import { Hono } from 'hono'

export const timezoneTxtHandler = new Hono().get('/timezone.txt', (c) => { throw new Error('Not implemented') })
