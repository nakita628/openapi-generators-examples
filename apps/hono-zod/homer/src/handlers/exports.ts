import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post('/exports', sValidator('json', ExportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/exports/:exportId', sValidator('param', z.object({ exportId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/exports/:exportId/download',
    sValidator('param', z.object({ exportId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
