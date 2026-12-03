import { Hono } from 'hono'
import { getActionDescribeDomainsHandler, postActionDescribeDomainsHandler } from '../routes'

export const actionDescribeDomainsHandler = new Hono()
  .get(
    '/#Action=DescribeDomains',
    getActionDescribeDomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDomains',
    postActionDescribeDomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
