import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDeleteBGPPeerHandler } from '../routes'

export const xAmzTargetOvertureServiceDeleteBgpPeerHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteBGPPeer',
  postXAmzTargetOvertureServiceDeleteBGPPeerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
