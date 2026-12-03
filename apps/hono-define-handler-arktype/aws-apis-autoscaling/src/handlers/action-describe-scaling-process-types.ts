import { Hono } from 'hono'
import {
  getActionDescribeScalingProcessTypesHandler,
  postActionDescribeScalingProcessTypesHandler,
} from '../routes'

export const actionDescribeScalingProcessTypesHandler = new Hono()
  .get(
    '/#Action=DescribeScalingProcessTypes',
    getActionDescribeScalingProcessTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeScalingProcessTypes',
    postActionDescribeScalingProcessTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
