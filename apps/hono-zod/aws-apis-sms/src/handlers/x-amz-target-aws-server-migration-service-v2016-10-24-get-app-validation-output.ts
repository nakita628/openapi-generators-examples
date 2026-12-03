import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetAppValidationOutputRequestSchema } from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024GetAppValidationOutputHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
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
        'x-amz-target': z.literal('AWSServerMigrationService_V2016_10_24.GetAppValidationOutput'),
      }),
    ),
    sValidator('json', GetAppValidationOutputRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
