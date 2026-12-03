import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AllocatePrivateVirtualInterfaceRequestSchema } from '../components'

export const xAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface',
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
      'x-amz-target': "'OvertureService.AllocatePrivateVirtualInterface'",
    }),
  ),
  sValidator('json', AllocatePrivateVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
