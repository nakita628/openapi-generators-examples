import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConfirmPrivateVirtualInterfaceRequestSchema } from '../components'

export const xAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface',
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
      'x-amz-target': "'OvertureService.ConfirmPrivateVirtualInterface'",
    }),
  ),
  sValidator('json', ConfirmPrivateVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
