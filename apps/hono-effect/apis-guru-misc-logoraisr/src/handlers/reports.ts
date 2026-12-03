import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReportRequestSchema } from '../components'

export const reportsHandler = new Hono()
  .get('/reports/', (c) => { throw new Error('Not implemented') })
  .post('/reports/', sValidator('json', Schema.toStandardSchemaV1(ReportRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_number/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_number: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
