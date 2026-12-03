import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeregisterComputeHandler } from '../routes'

export const xAmzTargetGameLiftDeregisterComputeHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeregisterCompute',
  postXAmzTargetGameLiftDeregisterComputeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
