import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CalculateRateRequestSchema } from '../components'

export const ratesHandler = new Hono().post(
  '/rates/calculate',
  tbValidator('json', CalculateRateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
