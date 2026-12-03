import { Hono } from 'hono'

export const contactSuggestionsHandler = new Hono().get('/contact-suggestions', (c) => { throw new Error('Not implemented') })
