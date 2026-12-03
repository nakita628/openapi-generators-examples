import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CostEstimateRequestSchema } from '../components'

export const getCostEstimateHandler = new Hono().post(
  '/getCostEstimate',
  tbValidator('json', CostEstimateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
