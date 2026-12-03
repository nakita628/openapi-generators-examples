import { Hono } from 'hono'

export const jobTypesHandler = new Hono().get('/jobTypes', (c) => { throw new Error('Not implemented') })
