import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchExecuteStatementInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810BatchExecuteStatementHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement',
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
      'x-amz-target': "'DynamoDB_20120810.BatchExecuteStatement'",
    }),
  ),
  sValidator('json', BatchExecuteStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
