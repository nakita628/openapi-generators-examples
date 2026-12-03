import { Hono } from 'hono'
import { getActionDescribePartnersHandler, postActionDescribePartnersHandler } from '../routes'

export const actionDescribePartnersHandler = new Hono()
  .get(
    '/#Action=DescribePartners',
    getActionDescribePartnersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePartners',
    postActionDescribePartnersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
