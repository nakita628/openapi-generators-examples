import { Hono } from 'hono'

export const adminHandler = new Hono().post('/admin/reload', (c) => { throw new Error('Not implemented') })
