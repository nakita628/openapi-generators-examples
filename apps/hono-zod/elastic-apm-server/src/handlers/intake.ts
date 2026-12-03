import { Hono } from 'hono'

export const intakeHandler = new Hono()
  .post('/intake/v2/events', (c) => { throw new Error('Not implemented') })
  .post('/intake/v2/rum/events', (c) => { throw new Error('Not implemented') })
  .post('/intake/v3/rum/events', (c) => { throw new Error('Not implemented') })
