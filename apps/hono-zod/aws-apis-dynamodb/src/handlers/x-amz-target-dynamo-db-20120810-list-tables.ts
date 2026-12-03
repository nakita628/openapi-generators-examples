import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListTablesInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810ListTablesHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListTables',
  sValidator(
    'query',
    z.object({
      Limit: z.string().exactOptional(),
      ExclusiveStartTableName: z.string().exactOptional(),
    }),
  ),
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
      'x-amz-target': z.literal('DynamoDB_20120810.ListTables'),
    }),
  ),
  sValidator('json', ListTablesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
