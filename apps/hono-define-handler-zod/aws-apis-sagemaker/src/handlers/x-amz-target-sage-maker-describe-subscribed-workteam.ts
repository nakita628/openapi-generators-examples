import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeSubscribedWorkteamHandler } from '../routes'

export const xAmzTargetSageMakerDescribeSubscribedWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
  postXAmzTargetSageMakerDescribeSubscribedWorkteamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
