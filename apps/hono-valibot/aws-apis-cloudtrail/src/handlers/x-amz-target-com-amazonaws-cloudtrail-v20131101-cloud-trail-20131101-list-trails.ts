import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListTrailsRequestSchema } from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTrails',
    sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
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
        'x-amz-target': v.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTrails',
        ),
      }),
    ),
    sValidator('json', ListTrailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
