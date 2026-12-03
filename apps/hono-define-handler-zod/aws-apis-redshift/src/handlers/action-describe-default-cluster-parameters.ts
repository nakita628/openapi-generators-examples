import { Hono } from 'hono'
import {
  getActionDescribeDefaultClusterParametersHandler,
  postActionDescribeDefaultClusterParametersHandler,
} from '../routes'

export const actionDescribeDefaultClusterParametersHandler = new Hono()
  .get(
    '/#Action=DescribeDefaultClusterParameters',
    getActionDescribeDefaultClusterParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDefaultClusterParameters',
    postActionDescribeDefaultClusterParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
