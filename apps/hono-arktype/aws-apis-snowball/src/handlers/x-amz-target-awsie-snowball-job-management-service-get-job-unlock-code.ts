import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetJobUnlockCodeRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceGetJobUnlockCodeHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode',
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
      'x-amz-target': "'AWSIESnowballJobManagementService.GetJobUnlockCode'",
    }),
  ),
  sValidator('json', GetJobUnlockCodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
