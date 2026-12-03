import { Hono } from 'hono'
import { postV1betaEstimateCostScenarioHandler } from '../routes'

export const v1betaEstimateCostScenarioHandler = new Hono().post(
  '/v1beta:estimateCostScenario',
  postV1betaEstimateCostScenarioHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
