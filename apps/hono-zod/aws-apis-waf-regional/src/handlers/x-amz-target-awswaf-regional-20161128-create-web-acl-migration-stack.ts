import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateWebACLMigrationStackRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128CreateWebAclMigrationStackHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateWebACLMigrationStack',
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
      'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateWebACLMigrationStack'),
    }),
  ),
  sValidator('json', CreateWebACLMigrationStackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
