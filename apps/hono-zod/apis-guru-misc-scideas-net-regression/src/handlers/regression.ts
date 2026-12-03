import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RegressionApiBodySchema } from '../components'

export const regressionHandler = new Hono().post(
  '/regression/api',
  sValidator('json', RegressionApiBodySchema),
  (c) => { throw new Error('Not implemented') },
)
