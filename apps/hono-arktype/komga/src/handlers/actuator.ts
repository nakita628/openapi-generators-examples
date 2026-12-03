import { Hono } from 'hono'

export const actuatorHandler = new Hono().get('/actuator/info', (c) => { throw new Error('Not implemented') })
