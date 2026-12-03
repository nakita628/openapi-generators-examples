import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post('/exports', sValidator('json', ExportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/exports/:exportId', sValidator('param', v.object({ exportId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/exports/:exportId/download',
    sValidator('param', v.object({ exportId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
