import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListLicenseManagerReportGeneratorsRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerListLicenseManagerReportGeneratorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators',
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
      'x-amz-target': v.literal('AWSLicenseManager.ListLicenseManagerReportGenerators'),
    }),
  ),
  sValidator('json', ListLicenseManagerReportGeneratorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
