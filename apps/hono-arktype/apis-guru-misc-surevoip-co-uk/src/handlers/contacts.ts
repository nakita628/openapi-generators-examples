import { Hono } from 'hono'

export const contactsHandler = new Hono().get('/contacts', (c) => { throw new Error('Not implemented') })
