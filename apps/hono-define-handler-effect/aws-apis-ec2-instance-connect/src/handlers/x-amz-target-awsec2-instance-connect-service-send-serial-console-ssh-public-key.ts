import { Hono } from 'hono'
import { postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyHandler } from '../routes'

export const xAmzTargetAwsec2InstanceConnectServiceSendSerialConsoleSshPublicKeyHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
    postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
