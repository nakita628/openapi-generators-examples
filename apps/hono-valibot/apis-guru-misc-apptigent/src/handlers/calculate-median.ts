import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateSeriesSchema } from '../components'

export const calculateMedianHandler = new Hono().post(
  '/CalculateMedian',
  sValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
