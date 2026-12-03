import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CostEstimateRequestSchema } from '../components'

export const getCostEstimateHandler = new Hono().post(
  '/getCostEstimate',
  sValidator('json', Schema.toStandardSchemaV1(CostEstimateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
