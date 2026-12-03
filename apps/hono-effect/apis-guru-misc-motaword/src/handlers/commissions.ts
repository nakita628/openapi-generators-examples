import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReportFilterSchema } from '../components'

export const commissionsHandler = new Hono()
  .get('/commissions', (c) => { throw new Error('Not implemented') })
  .post(
    '/commissions',
    sValidator('json', Schema.toStandardSchemaV1(ReportFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
