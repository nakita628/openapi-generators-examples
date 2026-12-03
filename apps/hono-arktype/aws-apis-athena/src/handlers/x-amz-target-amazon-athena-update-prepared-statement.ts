import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdatePreparedStatementInputSchema } from '../components'

export const xAmzTargetAmazonAthenaUpdatePreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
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
      'x-amz-target': "'AmazonAthena.UpdatePreparedStatement'",
    }),
  ),
  sValidator('json', UpdatePreparedStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
