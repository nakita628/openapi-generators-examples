import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post('/exports', tbValidator('json', ExportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/exports/:exportId',
    tbValidator('param', Type.Object({ exportId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/exports/:exportId/download',
    tbValidator('param', Type.Object({ exportId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
