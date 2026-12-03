import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ResourceExportRequestSchema, GraphExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post(
    '/exports/graph',
    sValidator('json', v.partial(v.object({ data: GraphExportRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/resource',
    sValidator('json', v.partial(v.object({ data: ResourceExportRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
