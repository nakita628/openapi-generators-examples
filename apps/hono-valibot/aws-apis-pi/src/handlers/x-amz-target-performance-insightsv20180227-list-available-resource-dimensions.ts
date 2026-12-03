import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListAvailableResourceDimensionsRequestSchema } from '../components'

export const xAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsHandler =
  new Hono().post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('PerformanceInsightsv20180227.ListAvailableResourceDimensions'),
      }),
    ),
    sValidator('json', ListAvailableResourceDimensionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
