import { Hono } from 'hono'

export const processesHandler = new Hono().get('/processes/', (c) => { throw new Error('Not implemented') })
