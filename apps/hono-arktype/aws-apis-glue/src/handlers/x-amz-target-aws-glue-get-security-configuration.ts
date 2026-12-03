import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetSecurityConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSecurityConfiguration',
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
      'x-amz-target': "'AWSGlue.GetSecurityConfiguration'",
    }),
  ),
  sValidator('json', GetSecurityConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
