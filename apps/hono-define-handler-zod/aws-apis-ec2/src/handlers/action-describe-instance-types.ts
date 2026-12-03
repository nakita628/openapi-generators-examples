import { Hono } from 'hono'
import {
  getActionDescribeInstanceTypesHandler,
  postActionDescribeInstanceTypesHandler,
} from '../routes'

export const actionDescribeInstanceTypesHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceTypes',
    getActionDescribeInstanceTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceTypes',
    postActionDescribeInstanceTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
