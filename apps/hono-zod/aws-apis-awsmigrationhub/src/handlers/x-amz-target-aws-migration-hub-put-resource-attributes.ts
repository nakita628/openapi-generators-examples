import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PutResourceAttributesRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubPutResourceAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.PutResourceAttributes',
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
      'x-amz-target': z.literal('AWSMigrationHub.PutResourceAttributes'),
    }),
  ),
  sValidator('json', PutResourceAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
