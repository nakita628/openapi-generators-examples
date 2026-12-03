import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListCalculationExecutionsRequestSchema } from '../components'

export const xAmzTargetAmazonAthenaListCalculationExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonAthena.ListCalculationExecutions'",
    }),
  ),
  sValidator('json', ListCalculationExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
