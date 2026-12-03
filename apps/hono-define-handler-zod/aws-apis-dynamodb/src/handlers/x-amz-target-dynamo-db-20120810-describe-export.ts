import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeExportHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeExportHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeExport',
  postXAmzTargetDynamoDB20120810DescribeExportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
