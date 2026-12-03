import { Hono } from 'hono'

export const areacodesHandler = new Hono().get('/areacodes', (c) => { throw new Error('Not implemented') })
