import { Hono } from 'hono'
import { postXAmzTargetGameLiftRegisterComputeHandler } from '../routes'

export const xAmzTargetGameLiftRegisterComputeHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.RegisterCompute',
  postXAmzTargetGameLiftRegisterComputeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
