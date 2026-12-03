import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateSeriesSchema } from '../components'

export const calculateSumHandler = new Hono().post(
  '/CalculateSum',
  sValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
