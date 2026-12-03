import { Hono } from 'hono'

export const profilesHandler = new Hono().get('/profiles', (c) => { throw new Error('Not implemented') })
