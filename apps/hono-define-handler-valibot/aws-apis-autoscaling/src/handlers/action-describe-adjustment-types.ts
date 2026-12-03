import { Hono } from 'hono'
import {
  getActionDescribeAdjustmentTypesHandler,
  postActionDescribeAdjustmentTypesHandler,
} from '../routes'

export const actionDescribeAdjustmentTypesHandler = new Hono()
  .get(
    '/#Action=DescribeAdjustmentTypes',
    getActionDescribeAdjustmentTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAdjustmentTypes',
    postActionDescribeAdjustmentTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
