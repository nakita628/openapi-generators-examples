import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCalculateSeriesSchema } from '../components'

export const calculateSumHandler = new Hono().post(
  '/CalculateSum',
  sValidator('json', Schema.toStandardSchemaV1(InputCalculateSeriesSchema)),
  (c) => { throw new Error('Not implemented') },
)
