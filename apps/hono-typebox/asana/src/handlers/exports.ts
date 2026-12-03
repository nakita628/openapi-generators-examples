import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ResourceExportRequestSchema, GraphExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post(
    '/exports/graph',
    tbValidator('json', Type.Object({ data: Type.Optional(GraphExportRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/resource',
    tbValidator('json', Type.Object({ data: Type.Optional(ResourceExportRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
