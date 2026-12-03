import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetQueryExecutionInputSchema } from '../components'

export const xAmzTargetAmazonAthenaGetQueryExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetQueryExecution',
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
      'x-amz-target': "'AmazonAthena.GetQueryExecution'",
    }),
  ),
  sValidator('json', GetQueryExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
