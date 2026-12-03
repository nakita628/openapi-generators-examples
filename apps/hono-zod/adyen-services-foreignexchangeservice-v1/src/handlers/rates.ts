import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CalculateRateRequestSchema } from '../components'

export const ratesHandler = new Hono().post(
  '/rates/calculate',
  sValidator('json', CalculateRateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
