import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BatchGetItemInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810BatchGetItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.BatchGetItem',
  sValidator('query', v.partial(v.object({ RequestItems: v.string() }))),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DynamoDB_20120810.BatchGetItem'),
    }),
  ),
  sValidator('json', BatchGetItemInputSchema),
  (c) => { throw new Error('Not implemented') },
)
