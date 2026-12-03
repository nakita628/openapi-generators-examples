import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateSeriesSchema } from '../components'

export const standardDeviationHandler = new Hono().post(
  '/StandardDeviation',
  tbValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
