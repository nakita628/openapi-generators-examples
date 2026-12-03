import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutAppReplicationConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024PutAppReplicationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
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
        'x-amz-target': "'AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration'",
      }),
    ),
    sValidator('json', PutAppReplicationConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
