import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeQueryDefinitionsHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeQueryDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions',
  postXAmzTargetLogs20140328DescribeQueryDefinitionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
