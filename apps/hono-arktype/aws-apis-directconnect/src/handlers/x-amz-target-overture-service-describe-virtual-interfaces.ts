import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeVirtualInterfacesRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDescribeVirtualInterfacesHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeVirtualInterfaces',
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
      'x-amz-target': "'OvertureService.DescribeVirtualInterfaces'",
    }),
  ),
  sValidator('json', DescribeVirtualInterfacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
