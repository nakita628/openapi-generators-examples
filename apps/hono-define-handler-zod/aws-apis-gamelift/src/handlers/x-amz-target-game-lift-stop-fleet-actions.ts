import { Hono } from 'hono'
import { postXAmzTargetGameLiftStopFleetActionsHandler } from '../routes'

export const xAmzTargetGameLiftStopFleetActionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StopFleetActions',
  postXAmzTargetGameLiftStopFleetActionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
