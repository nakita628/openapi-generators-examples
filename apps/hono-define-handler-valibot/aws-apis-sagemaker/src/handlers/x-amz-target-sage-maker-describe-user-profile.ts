import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeUserProfileHandler } from '../routes'

export const xAmzTargetSageMakerDescribeUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeUserProfile',
  postXAmzTargetSageMakerDescribeUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
