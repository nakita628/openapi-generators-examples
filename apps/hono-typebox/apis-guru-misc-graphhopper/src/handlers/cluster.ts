import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ClusterRequestSchema } from '../components'

export const clusterHandler = new Hono()
  .post('/cluster', tbValidator('json', ClusterRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cluster/calculate', tbValidator('json', ClusterRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/cluster/solution/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
