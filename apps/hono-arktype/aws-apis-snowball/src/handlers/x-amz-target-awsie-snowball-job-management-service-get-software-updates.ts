import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetSoftwareUpdatesRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceGetSoftwareUpdatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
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
      'x-amz-target': "'AWSIESnowballJobManagementService.GetSoftwareUpdates'",
    }),
  ),
  sValidator('json', GetSoftwareUpdatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
