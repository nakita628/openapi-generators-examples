import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RegressionApiBodySchema } from '../components'

export const regressionHandler = new Hono().post(
  '/regression/api',
  tbValidator('json', RegressionApiBodySchema),
  (c) => { throw new Error('Not implemented') },
)
