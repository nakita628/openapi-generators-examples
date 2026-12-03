import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaCancelCapacityReservationHandler } from '../routes'

export const xAmzTargetAmazonAthenaCancelCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CancelCapacityReservation',
  postXAmzTargetAmazonAthenaCancelCapacityReservationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
