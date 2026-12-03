import { Hono } from 'hono'

export const rolesHandler = new Hono().get('/roles', (c) => { throw new Error('Not implemented') })
