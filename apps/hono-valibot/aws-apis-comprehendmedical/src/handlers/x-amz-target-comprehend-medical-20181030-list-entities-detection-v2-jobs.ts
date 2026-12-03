import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListEntitiesDetectionV2JobsRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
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
        'x-amz-target': v.literal('ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs'),
      }),
    ),
    sValidator('json', ListEntitiesDetectionV2JobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
