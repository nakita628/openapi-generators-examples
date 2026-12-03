import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ClusterRequestSchema } from '../components'

export const clusterHandler = new Hono()
  .post('/cluster', sValidator('json', ClusterRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cluster/calculate', sValidator('json', ClusterRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/cluster/solution/:jobId', sValidator('param', v.object({ jobId: v.string() })), (c) => { throw new Error('Not implemented') })
