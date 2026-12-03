import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateCapacityReservationInputSchema } from '../components'

export const xAmzTargetAmazonAthenaCreateCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreateCapacityReservation',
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
      'x-amz-target': "'AmazonAthena.CreateCapacityReservation'",
    }),
  ),
  sValidator('json', CreateCapacityReservationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
