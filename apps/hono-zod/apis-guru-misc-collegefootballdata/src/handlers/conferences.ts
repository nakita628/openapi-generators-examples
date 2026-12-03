import { Hono } from 'hono'

export const conferencesHandler = new Hono().get('/conferences', (c) => { throw new Error('Not implemented') })
