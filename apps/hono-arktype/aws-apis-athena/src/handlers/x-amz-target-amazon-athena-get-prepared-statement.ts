import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetPreparedStatementInputSchema } from '../components'

export const xAmzTargetAmazonAthenaGetPreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetPreparedStatement',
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
      'x-amz-target': "'AmazonAthena.GetPreparedStatement'",
    }),
  ),
  sValidator('json', GetPreparedStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
