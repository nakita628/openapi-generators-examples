import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListHsmsRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceListHsmsHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListHsms',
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
      'x-amz-target': "'CloudHsmFrontendService.ListHsms'",
    }),
  ),
  sValidator('json', ListHsmsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
