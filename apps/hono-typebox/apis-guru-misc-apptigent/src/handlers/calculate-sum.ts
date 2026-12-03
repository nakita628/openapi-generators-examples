import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateSeriesSchema } from '../components'

export const calculateSumHandler = new Hono().post(
  '/CalculateSum',
  tbValidator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
