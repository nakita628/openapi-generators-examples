import { Hono } from 'hono'
import { getGetResponsePlanArnHandler } from '../routes'

export const getResponsePlanArnHandler = new Hono().get(
  '/getResponsePlan#arn',
  getGetResponsePlanArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
