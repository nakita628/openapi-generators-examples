import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateSeriesSchema } from '../components'

export const standardDeviationHandler = new Hono().post(
  '/StandardDeviation',
  sValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
