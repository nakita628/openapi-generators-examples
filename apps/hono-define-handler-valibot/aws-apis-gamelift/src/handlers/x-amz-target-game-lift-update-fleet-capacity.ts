import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateFleetCapacityHandler } from '../routes'

export const xAmzTargetGameLiftUpdateFleetCapacityHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateFleetCapacity',
  postXAmzTargetGameLiftUpdateFleetCapacityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
