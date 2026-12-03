import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateCostAllocationTagsStatusRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceUpdateCostAllocationTagsStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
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
        'x-amz-target': "'AWSInsightsIndexService.UpdateCostAllocationTagsStatus'",
      }),
    ),
    sValidator('json', UpdateCostAllocationTagsStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
