import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateLicenseManagerReportGeneratorRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerUpdateLicenseManagerReportGeneratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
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
        'x-amz-target': z.literal('AWSLicenseManager.UpdateLicenseManagerReportGenerator'),
      }),
    ),
    sValidator('json', UpdateLicenseManagerReportGeneratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
