import { Hono } from 'hono'
import { postV1betaBillingAccountEstimateCostScenarioHandler } from '../routes'

export const v1betaHandler = new Hono().post(
  '/v1beta/:billingAccount:estimateCostScenario',
  postV1betaBillingAccountEstimateCostScenarioHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
