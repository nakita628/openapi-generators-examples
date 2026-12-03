import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PredictRequestSchema } from '../components'

export const predictHandler = new Hono().post(
  '/predict',
  sValidator('json', PredictRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
