import { Hono } from 'hono'

export const streamHandler = new Hono().get('/stream/hep', (c) => { throw new Error('Not implemented') })
