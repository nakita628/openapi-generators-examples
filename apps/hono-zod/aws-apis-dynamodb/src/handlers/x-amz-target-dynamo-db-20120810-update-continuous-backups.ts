import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateContinuousBackupsInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810UpdateContinuousBackupsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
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
      'x-amz-target': z.literal('DynamoDB_20120810.UpdateContinuousBackups'),
    }),
  ),
  sValidator('json', UpdateContinuousBackupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
