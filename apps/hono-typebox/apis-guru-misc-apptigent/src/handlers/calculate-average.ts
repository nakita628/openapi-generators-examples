import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateSeriesSchema } from '../components'

export const calculateAverageHandler = new Hono().post(
  '/CalculateAverage',
  tbValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
