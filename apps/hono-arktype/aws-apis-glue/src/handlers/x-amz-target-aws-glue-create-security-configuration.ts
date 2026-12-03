import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSecurityConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsGlueCreateSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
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
      'x-amz-target': "'AWSGlue.CreateSecurityConfiguration'",
    }),
  ),
  sValidator('json', CreateSecurityConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
