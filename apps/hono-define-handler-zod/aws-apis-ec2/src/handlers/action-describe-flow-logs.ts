import { Hono } from 'hono'
import { getActionDescribeFlowLogsHandler, postActionDescribeFlowLogsHandler } from '../routes'

export const actionDescribeFlowLogsHandler = new Hono()
  .get(
    '/#Action=DescribeFlowLogs',
    getActionDescribeFlowLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeFlowLogs',
    postActionDescribeFlowLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
