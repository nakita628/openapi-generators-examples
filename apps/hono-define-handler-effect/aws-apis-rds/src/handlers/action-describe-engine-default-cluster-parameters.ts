import { Hono } from 'hono'
import {
  getActionDescribeEngineDefaultClusterParametersHandler,
  postActionDescribeEngineDefaultClusterParametersHandler,
} from '../routes'

export const actionDescribeEngineDefaultClusterParametersHandler = new Hono()
  .get(
    '/#Action=DescribeEngineDefaultClusterParameters',
    getActionDescribeEngineDefaultClusterParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEngineDefaultClusterParameters',
    postActionDescribeEngineDefaultClusterParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
