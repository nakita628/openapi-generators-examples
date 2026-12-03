import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteApplicationInputProcessingConfigurationRequestSchema } from '../components'

export const xAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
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
          'KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
        ),
      }),
    ),
    sValidator('json', DeleteApplicationInputProcessingConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
