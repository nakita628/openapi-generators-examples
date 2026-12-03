import { Hono } from 'hono'
import { postXAmzTargetGameLiftGetComputeAuthTokenHandler } from '../routes'

export const xAmzTargetGameLiftGetComputeAuthTokenHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.GetComputeAuthToken',
  postXAmzTargetGameLiftGetComputeAuthTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
