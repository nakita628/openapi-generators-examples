import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AllocatePublicVirtualInterfaceRequestSchema } from '../components'

export const xAmzTargetOvertureServiceAllocatePublicVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface',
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
      'x-amz-target': "'OvertureService.AllocatePublicVirtualInterface'",
    }),
  ),
  sValidator('json', AllocatePublicVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
