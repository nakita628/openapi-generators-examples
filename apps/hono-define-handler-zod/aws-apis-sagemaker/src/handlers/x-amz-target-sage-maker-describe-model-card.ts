import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeModelCardHandler } from '../routes'

export const xAmzTargetSageMakerDescribeModelCardHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelCard',
  postXAmzTargetSageMakerDescribeModelCardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
