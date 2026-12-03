import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteVpcPeeringConnectionHandler } from '../routes'

export const xAmzTargetGameLiftDeleteVpcPeeringConnectionHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteVpcPeeringConnection',
  postXAmzTargetGameLiftDeleteVpcPeeringConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
