import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutRetentionConfigurationRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServicePutRetentionConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration',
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
      'x-amz-target': "'StarlingDoveService.PutRetentionConfiguration'",
    }),
  ),
  sValidator('json', PutRetentionConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
