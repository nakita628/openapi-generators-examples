import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeLunaClientRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceDescribeLunaClientHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient',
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
      'x-amz-target': "'CloudHsmFrontendService.DescribeLunaClient'",
    }),
  ),
  sValidator('json', DescribeLunaClientRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
