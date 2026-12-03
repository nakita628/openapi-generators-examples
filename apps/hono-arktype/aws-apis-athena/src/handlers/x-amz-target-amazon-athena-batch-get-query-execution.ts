import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchGetQueryExecutionInputSchema } from '../components'

export const xAmzTargetAmazonAthenaBatchGetQueryExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.BatchGetQueryExecution',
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
      'x-amz-target': "'AmazonAthena.BatchGetQueryExecution'",
    }),
  ),
  sValidator('json', BatchGetQueryExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
