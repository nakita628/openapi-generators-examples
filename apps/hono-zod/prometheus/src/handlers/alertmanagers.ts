import { Hono } from 'hono'

export const alertmanagersHandler = new Hono().get('/alertmanagers', (c) => { throw new Error('Not implemented') })
