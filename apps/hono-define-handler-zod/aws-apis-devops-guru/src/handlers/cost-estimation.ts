import { Hono } from 'hono'
import { getCostEstimationHandler, putCostEstimationHandler } from '../routes'

export const costEstimationHandler = new Hono()
  .get(
    '/cost-estimation',
    getCostEstimationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cost-estimation',
    putCostEstimationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
