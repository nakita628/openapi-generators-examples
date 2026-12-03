import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaCreateCapacityReservationHandler } from '../routes'

export const xAmzTargetAmazonAthenaCreateCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreateCapacityReservation',
  postXAmzTargetAmazonAthenaCreateCapacityReservationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
