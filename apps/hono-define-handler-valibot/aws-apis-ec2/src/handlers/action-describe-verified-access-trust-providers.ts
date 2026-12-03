import { Hono } from 'hono'
import {
  getActionDescribeVerifiedAccessTrustProvidersHandler,
  postActionDescribeVerifiedAccessTrustProvidersHandler,
} from '../routes'

export const actionDescribeVerifiedAccessTrustProvidersHandler = new Hono()
  .get(
    '/#Action=DescribeVerifiedAccessTrustProviders',
    getActionDescribeVerifiedAccessTrustProvidersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVerifiedAccessTrustProviders',
    postActionDescribeVerifiedAccessTrustProvidersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
