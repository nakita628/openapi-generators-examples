import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReportRequestSchema } from '../components'

export const reportsHandler = new Hono()
  .get('/reports/', (c) => { throw new Error('Not implemented') })
  .post('/reports/', tbValidator('json', ReportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_number/',
    tbValidator('param', Type.Object({ report_number: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
