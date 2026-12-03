import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetLicenseManagerReportGeneratorRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerGetLicenseManagerReportGeneratorHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator',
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
      'x-amz-target': "'AWSLicenseManager.GetLicenseManagerReportGenerator'",
    }),
  ),
  sValidator('json', GetLicenseManagerReportGeneratorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
