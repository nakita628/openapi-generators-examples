import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateSeriesSchema } from '../components'

export const calculateMedianHandler = new Hono().post(
  '/CalculateMedian',
  tbValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
