import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeLoaRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDescribeLoaHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeLoa',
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
      'x-amz-target': "'OvertureService.DescribeLoa'",
    }),
  ),
  sValidator('json', DescribeLoaRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
