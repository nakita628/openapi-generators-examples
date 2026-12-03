import { Hono } from 'hono'

export const comboHandler = new Hono().put('/combo', (c) => { throw new Error('Not implemented') })
