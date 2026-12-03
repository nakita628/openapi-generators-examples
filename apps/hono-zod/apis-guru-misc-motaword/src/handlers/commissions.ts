import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ReportFilterSchema } from '../components'

export const commissionsHandler = new Hono()
  .get('/commissions', (c) => { throw new Error('Not implemented') })
  .post('/commissions', sValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
