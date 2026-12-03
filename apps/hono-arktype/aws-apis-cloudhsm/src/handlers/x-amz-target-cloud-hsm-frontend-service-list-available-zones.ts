import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAvailableZonesRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceListAvailableZonesHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones',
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
      'x-amz-target': "'CloudHsmFrontendService.ListAvailableZones'",
    }),
  ),
  sValidator('json', ListAvailableZonesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
