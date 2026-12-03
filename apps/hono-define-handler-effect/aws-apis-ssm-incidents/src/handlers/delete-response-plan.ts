import { Hono } from 'hono'
import { postDeleteResponsePlanHandler } from '../routes'

export const deleteResponsePlanHandler = new Hono().post(
  '/deleteResponsePlan',
  postDeleteResponsePlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
