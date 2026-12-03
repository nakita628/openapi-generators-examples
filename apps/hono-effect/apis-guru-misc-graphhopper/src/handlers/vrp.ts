import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RequestSchema } from '../components'

export const vrpHandler = new Hono()
  .post('/vrp', sValidator('json', Schema.toStandardSchemaV1(RequestSchema)), (c) => { throw new Error('Not implemented') })
  .post('/vrp/optimize', sValidator('json', Schema.toStandardSchemaV1(RequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/vrp/solution/:jobId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
