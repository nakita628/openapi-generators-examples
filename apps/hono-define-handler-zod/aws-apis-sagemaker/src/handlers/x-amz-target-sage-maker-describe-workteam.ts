import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeWorkteamHandler } from '../routes'

export const xAmzTargetSageMakerDescribeWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeWorkteam',
  postXAmzTargetSageMakerDescribeWorkteamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
