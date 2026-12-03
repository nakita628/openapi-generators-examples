import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RegisterUsageRequestSchema } from '../components'

export const xAmzTargetAwsmpMeteringServiceRegisterUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.RegisterUsage',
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
      'x-amz-target': "'AWSMPMeteringService.RegisterUsage'",
    }),
  ),
  sValidator('json', RegisterUsageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
