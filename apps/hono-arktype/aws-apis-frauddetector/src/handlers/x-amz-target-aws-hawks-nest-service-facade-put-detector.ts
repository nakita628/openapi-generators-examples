import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutDetectorRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadePutDetectorHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutDetector',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.PutDetector'",
    }),
  ),
  sValidator('json', PutDetectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
