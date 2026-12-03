import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FilterDatesSchema, QaFilterSchema, ReportFilterSchema } from '../components'

export const reportsHandler = new Hono()
  .post(
    '/reports/filter',
    sValidator('json', Schema.toStandardSchemaV1(FilterDatesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/language-pairs',
    sValidator('json', Schema.toStandardSchemaV1(ReportFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/projects',
    sValidator('json', Schema.toStandardSchemaV1(ReportFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports/qa', sValidator('json', Schema.toStandardSchemaV1(QaFilterSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/reports/users',
    sValidator('json', Schema.toStandardSchemaV1(ReportFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
