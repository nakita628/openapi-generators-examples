import { Hono } from 'hono'

export const getWelcomeChannelHandler = new Hono().get('/get_welcome_channel', (c) => { throw new Error('Not implemented') })
