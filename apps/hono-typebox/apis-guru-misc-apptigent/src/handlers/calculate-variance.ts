import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateSeriesSchema } from '../components'

export const calculateVarianceHandler = new Hono().post(
  '/CalculateVariance',
  tbValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
