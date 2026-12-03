import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RequestSchema } from '../components'

export const vrpHandler = new Hono()
  .post('/vrp', sValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vrp/optimize', sValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/vrp/solution/:jobId', sValidator('param', type({ jobId: 'string' })), (c) => { throw new Error('Not implemented') })
