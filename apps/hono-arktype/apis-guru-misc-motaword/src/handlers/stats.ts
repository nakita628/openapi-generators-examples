import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ReportFilterSchema } from '../components'

export const statsHandler = new Hono()
  .get('/stats', (c) => { throw new Error('Not implemented') })
  .get('/stats/commissions', (c) => { throw new Error('Not implemented') })
  .post('/stats/commissions', sValidator('json', ReportFilterSchema), (c) => { throw new Error('Not implemented') })
  .get('/stats/popular-pairs', (c) => { throw new Error('Not implemented') })
  .get('/stats/projects', (c) => { throw new Error('Not implemented') })
  .get('/stats/strings', (c) => { throw new Error('Not implemented') })
