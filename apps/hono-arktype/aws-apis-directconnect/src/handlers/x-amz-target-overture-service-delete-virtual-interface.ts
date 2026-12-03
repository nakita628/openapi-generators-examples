import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteVirtualInterfaceRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDeleteVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteVirtualInterface',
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
      'x-amz-target': "'OvertureService.DeleteVirtualInterface'",
    }),
  ),
  sValidator('json', DeleteVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
