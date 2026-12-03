import { Hono } from 'hono'

export const rootHandler = new Hono().options('/', (c) => { throw new Error('Not implemented') })
