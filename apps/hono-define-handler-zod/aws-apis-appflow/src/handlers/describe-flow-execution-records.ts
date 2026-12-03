import { Hono } from 'hono'
import { postDescribeFlowExecutionRecordsHandler } from '../routes'

export const describeFlowExecutionRecordsHandler = new Hono().post(
  '/describe-flow-execution-records',
  postDescribeFlowExecutionRecordsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
