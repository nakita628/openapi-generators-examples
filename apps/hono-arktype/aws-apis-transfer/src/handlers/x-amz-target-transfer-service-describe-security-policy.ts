import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeSecurityPolicyRequestSchema } from '../components'

export const xAmzTargetTransferServiceDescribeSecurityPolicyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeSecurityPolicy',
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
      'x-amz-target': "'TransferService.DescribeSecurityPolicy'",
    }),
  ),
  sValidator('json', DescribeSecurityPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
