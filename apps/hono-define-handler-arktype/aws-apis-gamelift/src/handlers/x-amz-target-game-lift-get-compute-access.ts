import { Hono } from 'hono'
import { postXAmzTargetGameLiftGetComputeAccessHandler } from '../routes'

export const xAmzTargetGameLiftGetComputeAccessHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.GetComputeAccess',
  postXAmzTargetGameLiftGetComputeAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
