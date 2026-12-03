import { Hono } from 'hono'
import { postCreateResponsePlanHandler } from '../routes'

export const createResponsePlanHandler = new Hono().post(
  '/createResponsePlan',
  postCreateResponsePlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
