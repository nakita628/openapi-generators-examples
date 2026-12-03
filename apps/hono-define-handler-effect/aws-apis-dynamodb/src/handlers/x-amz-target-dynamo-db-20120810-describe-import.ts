import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeImportHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeImportHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeImport',
  postXAmzTargetDynamoDB20120810DescribeImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
