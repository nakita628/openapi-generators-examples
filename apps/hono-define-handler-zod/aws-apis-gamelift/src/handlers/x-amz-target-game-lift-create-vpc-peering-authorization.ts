import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateVpcPeeringAuthorizationHandler } from '../routes'

export const xAmzTargetGameLiftCreateVpcPeeringAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization',
  postXAmzTargetGameLiftCreateVpcPeeringAuthorizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
