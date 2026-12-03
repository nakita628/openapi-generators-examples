import { Hono } from 'hono'
import {
  getActionDescribeScalingParametersHandler,
  postActionDescribeScalingParametersHandler,
} from '../routes'

export const actionDescribeScalingParametersHandler = new Hono()
  .get(
    '/#Action=DescribeScalingParameters',
    getActionDescribeScalingParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeScalingParameters',
    postActionDescribeScalingParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
