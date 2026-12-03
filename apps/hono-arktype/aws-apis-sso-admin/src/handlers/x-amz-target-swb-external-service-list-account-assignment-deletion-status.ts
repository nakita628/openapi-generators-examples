import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAccountAssignmentDeletionStatusRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceListAccountAssignmentDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'SWBExternalService.ListAccountAssignmentDeletionStatus'",
      }),
    ),
    sValidator('json', ListAccountAssignmentDeletionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
