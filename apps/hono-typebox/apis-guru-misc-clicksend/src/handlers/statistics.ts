import { Hono } from 'hono'

export const statisticsHandler = new Hono()
  .get('/statistics/sms', (c) => { throw new Error('Not implemented') })
  .get('/statistics/voice', (c) => { throw new Error('Not implemented') })
