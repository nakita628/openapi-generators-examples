import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetStatementResultRequestSchema } from '../components'

export const xAmzTargetRedshiftDataGetStatementResultHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.GetStatementResult',
  sValidator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'RedshiftData.GetStatementResult'",
    }),
  ),
  sValidator('json', GetStatementResultRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
