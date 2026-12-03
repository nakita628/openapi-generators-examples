import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTokensRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerListTokensHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListTokens',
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
      'x-amz-target': "'AWSLicenseManager.ListTokens'",
    }),
  ),
  sValidator('json', ListTokensRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
