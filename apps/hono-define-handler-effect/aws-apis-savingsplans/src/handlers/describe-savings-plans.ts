import { Hono } from 'hono'
import { postDescribeSavingsPlansHandler } from '../routes'

export const describeSavingsPlansHandler = new Hono().post(
  '/DescribeSavingsPlans',
  postDescribeSavingsPlansHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
