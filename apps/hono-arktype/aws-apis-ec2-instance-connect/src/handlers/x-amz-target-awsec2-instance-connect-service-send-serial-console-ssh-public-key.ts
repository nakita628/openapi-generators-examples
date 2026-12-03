import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendSerialConsoleSSHPublicKeyRequestSchema } from '../components'

export const xAmzTargetAwsec2InstanceConnectServiceSendSerialConsoleSshPublicKeyHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey'",
      }),
    ),
    sValidator('json', SendSerialConsoleSSHPublicKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
