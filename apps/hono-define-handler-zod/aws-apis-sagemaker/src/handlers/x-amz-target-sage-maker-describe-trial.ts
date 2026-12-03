import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeTrialHandler } from '../routes'

export const xAmzTargetSageMakerDescribeTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTrial',
  postXAmzTargetSageMakerDescribeTrialHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
