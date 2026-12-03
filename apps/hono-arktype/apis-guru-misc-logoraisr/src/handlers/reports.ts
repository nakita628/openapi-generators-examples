import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReportRequestSchema } from '../components'

export const reportsHandler = new Hono()
  .get('/reports/', (c) => { throw new Error('Not implemented') })
  .post('/reports/', sValidator('json', ReportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_number/',
    sValidator('param', type({ report_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
