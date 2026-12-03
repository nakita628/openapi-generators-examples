import { Hono } from 'hono'

export const emojiHandler = new Hono().get('/emoji', (c) => { throw new Error('Not implemented') })
