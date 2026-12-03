import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CostEstimateRequestSchema } from '../components'

export const getCostEstimateHandler = new Hono().post(
  '/getCostEstimate',
  sValidator('json', CostEstimateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
