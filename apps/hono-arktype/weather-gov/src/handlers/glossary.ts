import { Hono } from 'hono'

export const glossaryHandler = new Hono().get('/glossary', (c) => { throw new Error('Not implemented') })
