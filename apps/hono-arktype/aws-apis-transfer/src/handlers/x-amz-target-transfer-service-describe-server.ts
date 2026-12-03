import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeServerRequestSchema } from '../components'

export const xAmzTargetTransferServiceDescribeServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeServer',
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
      'x-amz-target': "'TransferService.DescribeServer'",
    }),
  ),
  sValidator('json', DescribeServerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
