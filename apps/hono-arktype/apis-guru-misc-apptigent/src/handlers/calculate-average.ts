import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateSeriesSchema } from '../components'

export const calculateAverageHandler = new Hono().post(
  '/CalculateAverage',
  sValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
