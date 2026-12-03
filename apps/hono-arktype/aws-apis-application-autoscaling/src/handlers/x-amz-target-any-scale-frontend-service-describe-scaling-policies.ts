import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeScalingPoliciesRequestSchema } from '../components'

export const xAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AnyScaleFrontendService.DescribeScalingPolicies'",
    }),
  ),
  sValidator('json', DescribeScalingPoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
