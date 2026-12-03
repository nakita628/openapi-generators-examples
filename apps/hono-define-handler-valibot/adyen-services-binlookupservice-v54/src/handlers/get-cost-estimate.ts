import { Hono } from 'hono'
import { postGetCostEstimateHandler } from '../routes'

export const getCostEstimateHandler = new Hono().post(
  '/getCostEstimate',
  postGetCostEstimateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
