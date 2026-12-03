import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResourceExportRequestSchema, GraphExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post(
    '/exports/graph',
    sValidator('json', type({ 'data?': GraphExportRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/resource',
    sValidator('json', type({ 'data?': ResourceExportRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
