import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListLoggingConfigurationsRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128ListLoggingConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListLoggingConfigurations',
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
      'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListLoggingConfigurations'),
    }),
  ),
  sValidator('json', ListLoggingConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
