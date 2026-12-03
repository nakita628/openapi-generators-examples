import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FilterDatesSchema, QaFilterSchema, ReportFilterSchema } from '../components'

export const reportsHandler = new Hono()
  .post('/reports/filter', sValidator('json', FilterDatesSchema), (c) => { throw new Error('Not implemented') })
  .post('/reports/language-pairs', sValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
  .post('/reports/projects', sValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
  .post('/reports/qa', sValidator('json', QaFilterSchema), (c) => { throw new Error('Not implemented') })
  .post('/reports/users', sValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
