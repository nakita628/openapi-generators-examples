import { Hono } from 'hono'
import { postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyHandler } from '../routes'

export const xAmzTargetAwsec2InstanceConnectServiceSendSshPublicKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey',
  postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
