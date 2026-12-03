import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReportRequestSchema } from '../components'

export const reportsHandler = new Hono()
  .get('/reports/', (c) => { throw new Error('Not implemented') })
  .post('/reports/', sValidator('json', ReportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_number/',
    sValidator('param', v.object({ report_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
