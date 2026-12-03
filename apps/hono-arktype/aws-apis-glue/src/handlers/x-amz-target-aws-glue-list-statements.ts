import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListStatementsRequestSchema } from '../components'

export const xAmzTargetAwsGlueListStatementsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListStatements',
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
      'x-amz-target': "'AWSGlue.ListStatements'",
    }),
  ),
  sValidator('json', ListStatementsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
