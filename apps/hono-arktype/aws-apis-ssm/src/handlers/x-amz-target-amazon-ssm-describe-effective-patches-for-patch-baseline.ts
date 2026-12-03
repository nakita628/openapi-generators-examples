import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEffectivePatchesForPatchBaselineRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDescribeEffectivePatchesForPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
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
      'x-amz-target': "'AmazonSSM.DescribeEffectivePatchesForPatchBaseline'",
    }),
  ),
  sValidator('json', DescribeEffectivePatchesForPatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
