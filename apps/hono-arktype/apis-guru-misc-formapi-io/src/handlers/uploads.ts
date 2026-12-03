import { Hono } from 'hono'

export const uploadsHandler = new Hono().get('/uploads/presign', (c) => { throw new Error('Not implemented') })
