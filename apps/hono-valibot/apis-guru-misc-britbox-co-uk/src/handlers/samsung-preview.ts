import { Hono } from 'hono'

export const samsungPreviewHandler = new Hono().get('/samsung-preview', (c) => { throw new Error('Not implemented') })
