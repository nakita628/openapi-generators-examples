import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartFHIRImportJobRequestSchema } from '../components'

export const xAmzTargetHealthLakeStartFhirImportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.StartFHIRImportJob',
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
      'x-amz-target': v.literal('HealthLake.StartFHIRImportJob'),
    }),
  ),
  sValidator('json', StartFHIRImportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
