import { Hono } from 'hono'

export const vmCountersHandler = new Hono().get('/vm.counters', (c) => { throw new Error('Not implemented') })
