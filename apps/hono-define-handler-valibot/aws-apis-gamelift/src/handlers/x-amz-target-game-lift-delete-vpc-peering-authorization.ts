import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteVpcPeeringAuthorizationHandler } from '../routes'

export const xAmzTargetGameLiftDeleteVpcPeeringAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization',
  postXAmzTargetGameLiftDeleteVpcPeeringAuthorizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
