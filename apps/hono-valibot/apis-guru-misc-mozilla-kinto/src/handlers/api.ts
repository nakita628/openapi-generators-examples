import { Hono } from 'hono'

export const apiHandler = new Hono().get('/__api__', (c) => { throw new Error('Not implemented') })
