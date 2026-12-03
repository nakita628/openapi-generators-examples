import { Hono } from 'hono'

export const nvinfoHandler = new Hono().get('/nvinfo', (c) => { throw new Error('Not implemented') })
