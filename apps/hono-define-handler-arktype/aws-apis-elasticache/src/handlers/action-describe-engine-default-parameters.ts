import { Hono } from 'hono'
import {
  getActionDescribeEngineDefaultParametersHandler,
  postActionDescribeEngineDefaultParametersHandler,
} from '../routes'

export const actionDescribeEngineDefaultParametersHandler = new Hono()
  .get(
    '/#Action=DescribeEngineDefaultParameters',
    getActionDescribeEngineDefaultParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEngineDefaultParameters',
    postActionDescribeEngineDefaultParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
