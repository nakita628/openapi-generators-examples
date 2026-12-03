import { Hono } from 'hono'
import { postXAmzTargetGameLiftListComputeHandler } from '../routes'

export const xAmzTargetGameLiftListComputeHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListCompute',
  postXAmzTargetGameLiftListComputeHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
