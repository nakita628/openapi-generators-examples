import { Hono } from 'hono'

export const operatingSystemsHandler = new Hono().get('/operating-systems', (c) => { throw new Error('Not implemented') })
