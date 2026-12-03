import { Hono } from 'hono'

export const frontendHandler = new Hono().get('/frontend/settings', (c) => { throw new Error('Not implemented') })
