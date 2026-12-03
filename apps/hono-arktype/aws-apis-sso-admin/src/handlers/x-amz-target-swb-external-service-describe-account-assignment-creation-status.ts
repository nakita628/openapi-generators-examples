import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAccountAssignmentCreationStatusRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceDescribeAccountAssignmentCreationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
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
        'x-amz-target': "'SWBExternalService.DescribeAccountAssignmentCreationStatus'",
      }),
    ),
    sValidator('json', DescribeAccountAssignmentCreationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
