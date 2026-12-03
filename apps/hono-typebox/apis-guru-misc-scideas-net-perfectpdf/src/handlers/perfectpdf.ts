import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PerfectpdfApiBodySchema } from '../components'

export const perfectpdfHandler = new Hono().post(
  '/perfectpdf/api',
  tbValidator('json', PerfectpdfApiBodySchema),
  (c) => { throw new Error('Not implemented') },
)
