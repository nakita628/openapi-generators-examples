import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReportRequestSchema } from '../components'

export const reportsHandler = new Hono()
  .get('/reports/', (c) => { throw new Error('Not implemented') })
  .post('/reports/', sValidator('json', ReportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_number/',
    sValidator('param', z.object({ report_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
