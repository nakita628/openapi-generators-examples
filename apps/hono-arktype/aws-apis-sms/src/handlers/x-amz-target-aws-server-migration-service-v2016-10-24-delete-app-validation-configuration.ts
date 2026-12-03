import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteAppValidationConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppValidationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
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
        'x-amz-target': "'AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration'",
      }),
    ),
    sValidator('json', DeleteAppValidationConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
