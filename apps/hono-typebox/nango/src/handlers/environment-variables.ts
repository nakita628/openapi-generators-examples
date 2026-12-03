import { Hono } from 'hono'

export const environmentVariablesHandler = new Hono().get('/environment-variables', (c) => { throw new Error('Not implemented') })
