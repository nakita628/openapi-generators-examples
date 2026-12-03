import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PredictRequestSchema } from '../components'

export const predictHandler = new Hono().post(
  '/predict',
  tbValidator('json', PredictRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
