import { Hono } from 'hono'

export const billingCyclesHandler = new Hono().get('/billingCycles', (c) => { throw new Error('Not implemented') })
