import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetEntitlementsRequestSchema } from '../components'

export const xAmzTargetAwsmpEntitlementServiceGetEntitlementsHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPEntitlementService.GetEntitlements',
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
      'x-amz-target': "'AWSMPEntitlementService.GetEntitlements'",
    }),
  ),
  sValidator('json', GetEntitlementsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
