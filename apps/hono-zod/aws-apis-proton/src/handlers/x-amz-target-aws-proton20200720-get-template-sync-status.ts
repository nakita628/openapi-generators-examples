import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetTemplateSyncStatusInputSchema } from '../components'

export const xAmzTargetAwsProton20200720GetTemplateSyncStatusHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus',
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
      'x-amz-target': z.literal('AwsProton20200720.GetTemplateSyncStatus'),
    }),
  ),
  sValidator('json', GetTemplateSyncStatusInputSchema),
  (c) => { throw new Error('Not implemented') },
)
