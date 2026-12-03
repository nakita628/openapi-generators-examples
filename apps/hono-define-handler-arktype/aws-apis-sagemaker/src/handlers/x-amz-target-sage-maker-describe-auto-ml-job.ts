import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeAutoMLJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeAutoMlJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAutoMLJob',
  postXAmzTargetSageMakerDescribeAutoMLJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
