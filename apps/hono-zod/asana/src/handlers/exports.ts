import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ResourceExportRequestSchema, GraphExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post(
    '/exports/graph',
    sValidator('json', z.object({ data: GraphExportRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/resource',
    sValidator('json', z.object({ data: ResourceExportRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
