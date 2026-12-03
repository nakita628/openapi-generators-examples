import { Hono } from 'hono'
import { postXAmzTargetGameLiftStartFleetActionsHandler } from '../routes'

export const xAmzTargetGameLiftStartFleetActionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StartFleetActions',
  postXAmzTargetGameLiftStartFleetActionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
