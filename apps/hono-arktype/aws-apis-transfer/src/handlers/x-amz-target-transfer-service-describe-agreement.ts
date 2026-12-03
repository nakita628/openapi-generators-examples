import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAgreementRequestSchema } from '../components'

export const xAmzTargetTransferServiceDescribeAgreementHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeAgreement',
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
      'x-amz-target': "'TransferService.DescribeAgreement'",
    }),
  ),
  sValidator('json', DescribeAgreementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
