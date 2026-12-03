import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ReportFilterSchema } from '../components'

export const commissionsHandler = new Hono()
  .get('/commissions', (c) => { throw new Error('Not implemented') })
  .post('/commissions', tbValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
