import { Hono } from 'hono'

export const getChannelsHandler = new Hono().get('/get_channels', (c) => { throw new Error('Not implemented') })
