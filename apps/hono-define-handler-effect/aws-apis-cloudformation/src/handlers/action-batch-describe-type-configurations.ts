import { Hono } from 'hono'
import {
  getActionBatchDescribeTypeConfigurationsHandler,
  postActionBatchDescribeTypeConfigurationsHandler,
} from '../routes'

export const actionBatchDescribeTypeConfigurationsHandler = new Hono()
  .get(
    '/#Action=BatchDescribeTypeConfigurations',
    getActionBatchDescribeTypeConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchDescribeTypeConfigurations',
    postActionBatchDescribeTypeConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
