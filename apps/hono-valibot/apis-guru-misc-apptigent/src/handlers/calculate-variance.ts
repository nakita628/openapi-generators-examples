import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateSeriesSchema } from '../components'

export const calculateVarianceHandler = new Hono().post(
  '/CalculateVariance',
  sValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
