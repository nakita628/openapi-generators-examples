import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchGetDocumentStatusRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceBatchGetDocumentStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus',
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
      'x-amz-target': "'AWSKendraFrontendService.BatchGetDocumentStatus'",
    }),
  ),
  sValidator('json', BatchGetDocumentStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
