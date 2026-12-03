import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post('/exports', sValidator('json', ExportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/exports/:exportId', sValidator('param', type({ exportId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/exports/:exportId/download', sValidator('param', type({ exportId: 'string' })), (c) => { throw new Error('Not implemented') })
