import { Hono } from 'hono'

export const currenciesHandler = new Hono().get('/currencies', (c) => { throw new Error('Not implemented') })
