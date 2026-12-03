import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CancelStatementRequestSchema } from '../components'

export const xAmzTargetRedshiftDataCancelStatementHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.CancelStatement',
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
      'x-amz-target': "'RedshiftData.CancelStatement'",
    }),
  ),
  sValidator('json', CancelStatementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
