import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAccessControlConfigurationsRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceListAccessControlConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'AWSKendraFrontendService.ListAccessControlConfigurations'",
      }),
    ),
    sValidator('json', ListAccessControlConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
