import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateJobRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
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
      'x-amz-target': "'AWSIESnowballJobManagementService.UpdateJob'",
    }),
  ),
  sValidator('json', UpdateJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
