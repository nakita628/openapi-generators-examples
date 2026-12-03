import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAccountAssignmentDeletionStatusRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceDescribeAccountAssignmentDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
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
        'x-amz-target': "'SWBExternalService.DescribeAccountAssignmentDeletionStatus'",
      }),
    ),
    sValidator('json', DescribeAccountAssignmentDeletionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
