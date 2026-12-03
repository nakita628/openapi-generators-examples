import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDetectorVersionRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateDetectorVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersion',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateDetectorVersion'",
    }),
  ),
  sValidator('json', UpdateDetectorVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
