import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeAutoMLJobV2Handler } from '../routes'

export const xAmzTargetSageMakerDescribeAutoMlJobV2Handler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
  postXAmzTargetSageMakerDescribeAutoMLJobV2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
