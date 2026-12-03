import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchGetPreparedStatementInputSchema } from '../components'

export const xAmzTargetAmazonAthenaBatchGetPreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement',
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
      'x-amz-target': "'AmazonAthena.BatchGetPreparedStatement'",
    }),
  ),
  sValidator('json', BatchGetPreparedStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
