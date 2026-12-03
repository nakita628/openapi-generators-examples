import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jobsHandler = new Hono()
  .get('/jobs', sValidator('query', type({ 'expand?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/jobs/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/cancel', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/pause', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/resubmit', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/jobs/:id/resume', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/jobs/:id/:key', sValidator('param', type({ id: 'string', key: 'string' })), (c) => { throw new Error('Not implemented') })
