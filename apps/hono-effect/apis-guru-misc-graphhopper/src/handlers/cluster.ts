import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ClusterRequestSchema } from '../components'

export const clusterHandler = new Hono()
  .post('/cluster', sValidator('json', Schema.toStandardSchemaV1(ClusterRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/cluster/calculate',
    sValidator('json', Schema.toStandardSchemaV1(ClusterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/solution/:jobId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
