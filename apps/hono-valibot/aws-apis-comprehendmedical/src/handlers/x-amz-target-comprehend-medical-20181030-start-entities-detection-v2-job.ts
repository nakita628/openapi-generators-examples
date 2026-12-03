import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartEntitiesDetectionV2JobRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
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
        'x-amz-target': v.literal('ComprehendMedical_20181030.StartEntitiesDetectionV2Job'),
      }),
    ),
    sValidator('json', StartEntitiesDetectionV2JobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
