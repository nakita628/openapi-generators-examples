import { Hono } from 'hono'

export const boxHandler = new Hono().get('/box/menus', (c) => { throw new Error('Not implemented') })
