import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteBGPPeerRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDeleteBgpPeerHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteBGPPeer',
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
      'x-amz-target': "'OvertureService.DeleteBGPPeer'",
    }),
  ),
  sValidator('json', DeleteBGPPeerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
