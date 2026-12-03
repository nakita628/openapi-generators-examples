import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateIndexRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceUpdateIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UpdateIndex',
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
      'x-amz-target': "'AWSKendraFrontendService.UpdateIndex'",
    }),
  ),
  sValidator('json', UpdateIndexRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
