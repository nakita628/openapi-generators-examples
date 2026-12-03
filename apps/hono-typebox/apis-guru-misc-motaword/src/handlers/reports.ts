import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FilterDatesSchema, QaFilterSchema, ReportFilterSchema } from '../components'

export const reportsHandler = new Hono()
  .post('/reports/filter', tbValidator('json', FilterDatesSchema), (c) => { throw new Error('Not implemented') })
  .post('/reports/language-pairs', tbValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
  .post('/reports/projects', tbValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
  .post('/reports/qa', tbValidator('json', QaFilterSchema), (c) => { throw new Error('Not implemented') })
  .post('/reports/users', tbValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
