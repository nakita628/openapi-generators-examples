import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateFleetAttributesHandler } from '../routes'

export const xAmzTargetGameLiftUpdateFleetAttributesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateFleetAttributes',
  postXAmzTargetGameLiftUpdateFleetAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
