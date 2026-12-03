import { Hono } from 'hono'

export const patchHandler = new Hono().patch('/patch', (c) => { throw new Error('Not implemented') })
