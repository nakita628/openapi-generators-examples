import { Hono } from 'hono'
import { getActionDescribePoliciesHandler, postActionDescribePoliciesHandler } from '../routes'

export const actionDescribePoliciesHandler = new Hono()
  .get(
    '/#Action=DescribePolicies',
    getActionDescribePoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePolicies',
    postActionDescribePoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
