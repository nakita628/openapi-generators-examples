import { Hono } from 'hono'
import { postXAmzTargetAppRunnerStartDeploymentHandler } from '../routes'

export const xAmzTargetAppRunnerStartDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.StartDeployment',
  postXAmzTargetAppRunnerStartDeploymentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
