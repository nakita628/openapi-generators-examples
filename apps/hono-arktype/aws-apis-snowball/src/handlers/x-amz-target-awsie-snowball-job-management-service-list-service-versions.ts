import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListServiceVersionsRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceListServiceVersionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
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
        'x-amz-target': "'AWSIESnowballJobManagementService.ListServiceVersions'",
      }),
    ),
    sValidator('json', ListServiceVersionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
