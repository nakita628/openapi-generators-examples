import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAccessRequestSchema } from '../components'

export const xAmzTargetTransferServiceDescribeAccessHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeAccess',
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
      'x-amz-target': "'TransferService.DescribeAccess'",
    }),
  ),
  sValidator('json', DescribeAccessRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
