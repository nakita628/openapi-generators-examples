import { Hono } from 'hono'

export const userSystemOverridesHandler = new Hono().get('/UserSystemOverrides/', (c) => { throw new Error('Not implemented') })
