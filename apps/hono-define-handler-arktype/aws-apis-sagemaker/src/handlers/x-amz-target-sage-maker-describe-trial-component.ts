import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeTrialComponentHandler } from '../routes'

export const xAmzTargetSageMakerDescribeTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTrialComponent',
  postXAmzTargetSageMakerDescribeTrialComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
