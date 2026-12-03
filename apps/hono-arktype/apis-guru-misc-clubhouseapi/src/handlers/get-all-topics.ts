import { Hono } from 'hono'

export const getAllTopicsHandler = new Hono().get('/get_all_topics', (c) => { throw new Error('Not implemented') })
