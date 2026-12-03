import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExecuteStatementInputSchema } from '../components'

export const xAmzTargetRedshiftDataExecuteStatementHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.ExecuteStatement',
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
      'x-amz-target': "'RedshiftData.ExecuteStatement'",
    }),
  ),
  sValidator('json', ExecuteStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
