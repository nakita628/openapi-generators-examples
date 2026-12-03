import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateCostAllocationTagsStatusRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceUpdateCostAllocationTagsStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSInsightsIndexService.UpdateCostAllocationTagsStatus'),
      }),
    ),
    sValidator('json', UpdateCostAllocationTagsStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
