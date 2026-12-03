import { Hono } from 'hono'

export const cleanHandler = new Hono().on('HEAD', '/clean', (c) => { throw new Error('Not implemented') })
