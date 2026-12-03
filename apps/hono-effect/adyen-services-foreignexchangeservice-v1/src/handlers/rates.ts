import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CalculateRateRequestSchema } from '../components'

export const ratesHandler = new Hono().post(
  '/rates/calculate',
  sValidator('json', Schema.toStandardSchemaV1(CalculateRateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
