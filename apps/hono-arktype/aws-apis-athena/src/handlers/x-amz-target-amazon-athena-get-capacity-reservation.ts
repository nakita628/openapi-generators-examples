import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCapacityReservationInputSchema } from '../components'

export const xAmzTargetAmazonAthenaGetCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCapacityReservation',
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
      'x-amz-target': "'AmazonAthena.GetCapacityReservation'",
    }),
  ),
  sValidator('json', GetCapacityReservationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
