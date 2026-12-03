import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutScalingPolicyRequestSchema } from '../components'

export const xAmzTargetAnyScaleFrontendServicePutScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy',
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
      'x-amz-target': "'AnyScaleFrontendService.PutScalingPolicy'",
    }),
  ),
  sValidator('json', PutScalingPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
