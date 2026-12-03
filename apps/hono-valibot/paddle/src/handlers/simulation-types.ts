import { Hono } from 'hono'

export const simulationTypesHandler = new Hono().get('/simulation-types', (c) => { throw new Error('Not implemented') })
