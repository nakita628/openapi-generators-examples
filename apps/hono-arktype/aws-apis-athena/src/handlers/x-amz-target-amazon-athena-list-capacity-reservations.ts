import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListCapacityReservationsInputSchema } from '../components'

export const xAmzTargetAmazonAthenaListCapacityReservationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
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
      'x-amz-target': "'AmazonAthena.ListCapacityReservations'",
    }),
  ),
  sValidator('json', ListCapacityReservationsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
