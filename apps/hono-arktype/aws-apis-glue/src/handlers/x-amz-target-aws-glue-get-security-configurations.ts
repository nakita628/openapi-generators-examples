import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetSecurityConfigurationsRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetSecurityConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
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
      'x-amz-target': "'AWSGlue.GetSecurityConfigurations'",
    }),
  ),
  sValidator('json', GetSecurityConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
