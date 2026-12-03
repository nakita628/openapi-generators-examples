import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutRemediationExceptionsRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServicePutRemediationExceptionsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutRemediationExceptions',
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
      'x-amz-target': "'StarlingDoveService.PutRemediationExceptions'",
    }),
  ),
  sValidator('json', PutRemediationExceptionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
