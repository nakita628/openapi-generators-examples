import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListServiceVersionsRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceListServiceVersionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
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
        'x-amz-target': v.literal('AWSIESnowballJobManagementService.ListServiceVersions'),
      }),
    ),
    sValidator('json', ListServiceVersionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
