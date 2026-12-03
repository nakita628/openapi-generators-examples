import { Hono } from 'hono'

export const markAllAsReadHandler = new Hono().post('/mark_all_as_read', (c) => { throw new Error('Not implemented') })
