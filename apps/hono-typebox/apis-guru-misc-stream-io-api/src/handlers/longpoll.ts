import { Hono } from 'hono'

export const longpollHandler = new Hono().get('/longpoll', (c) => { throw new Error('Not implemented') })
