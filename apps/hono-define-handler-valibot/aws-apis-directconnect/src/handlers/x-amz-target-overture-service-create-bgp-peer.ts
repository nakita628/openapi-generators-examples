import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreateBGPPeerHandler } from '../routes'

export const xAmzTargetOvertureServiceCreateBgpPeerHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreateBGPPeer',
  postXAmzTargetOvertureServiceCreateBGPPeerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
