import { Hono } from 'hono'

export const plansHandler = new Hono().get('/plans/', (c) => { throw new Error('Not implemented') })
