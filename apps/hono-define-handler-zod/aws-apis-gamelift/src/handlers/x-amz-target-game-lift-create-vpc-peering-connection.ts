import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateVpcPeeringConnectionHandler } from '../routes'

export const xAmzTargetGameLiftCreateVpcPeeringConnectionHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateVpcPeeringConnection',
  postXAmzTargetGameLiftCreateVpcPeeringConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
