import { Hono } from 'hono'

export const putHandler = new Hono().put('/put', (c) => { throw new Error('Not implemented') })
