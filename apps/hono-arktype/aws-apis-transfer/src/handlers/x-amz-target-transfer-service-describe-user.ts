import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeUserRequestSchema } from '../components'

export const xAmzTargetTransferServiceDescribeUserHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeUser',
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
      'x-amz-target': "'TransferService.DescribeUser'",
    }),
  ),
  sValidator('json', DescribeUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
