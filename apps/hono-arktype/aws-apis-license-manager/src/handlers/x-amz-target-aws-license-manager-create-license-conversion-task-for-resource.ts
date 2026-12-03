import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLicenseConversionTaskForResourceRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerCreateLicenseConversionTaskForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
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
        'x-amz-target': "'AWSLicenseManager.CreateLicenseConversionTaskForResource'",
      }),
    ),
    sValidator('json', CreateLicenseConversionTaskForResourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
