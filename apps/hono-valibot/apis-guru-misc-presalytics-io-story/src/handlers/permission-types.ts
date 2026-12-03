import { Hono } from 'hono'

export const permissionTypesHandler = new Hono().get('/permission_types', (c) => { throw new Error('Not implemented') })
