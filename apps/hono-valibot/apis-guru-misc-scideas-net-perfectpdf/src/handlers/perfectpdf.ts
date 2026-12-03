import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PerfectpdfApiBodySchema } from '../components'

export const perfectpdfHandler = new Hono().post(
  '/perfectpdf/api',
  sValidator('json', PerfectpdfApiBodySchema),
  (c) => { throw new Error('Not implemented') },
)
