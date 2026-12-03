import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RequestSchema } from '../components'

export const vrpHandler = new Hono()
  .post('/vrp', sValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vrp/optimize', sValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/vrp/solution/:jobId', sValidator('param', z.object({ jobId: z.string() })), (c) => { throw new Error('Not implemented') })
