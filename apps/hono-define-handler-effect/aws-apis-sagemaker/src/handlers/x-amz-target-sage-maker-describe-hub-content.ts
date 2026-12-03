import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeHubContentHandler } from '../routes'

export const xAmzTargetSageMakerDescribeHubContentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeHubContent',
  postXAmzTargetSageMakerDescribeHubContentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
