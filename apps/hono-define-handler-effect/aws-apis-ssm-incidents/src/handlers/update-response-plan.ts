import { Hono } from 'hono'
import { postUpdateResponsePlanHandler } from '../routes'

export const updateResponsePlanHandler = new Hono().post(
  '/updateResponsePlan',
  postUpdateResponsePlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
