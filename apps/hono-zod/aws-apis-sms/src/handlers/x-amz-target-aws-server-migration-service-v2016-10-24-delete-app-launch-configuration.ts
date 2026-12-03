import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteAppLaunchConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppLaunchConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
        ),
      }),
    ),
    sValidator('json', DeleteAppLaunchConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
