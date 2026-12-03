import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeConfigRuleEvaluationStatusRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus',
    sValidator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'StarlingDoveService.DescribeConfigRuleEvaluationStatus'",
      }),
    ),
    sValidator('json', DescribeConfigRuleEvaluationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
