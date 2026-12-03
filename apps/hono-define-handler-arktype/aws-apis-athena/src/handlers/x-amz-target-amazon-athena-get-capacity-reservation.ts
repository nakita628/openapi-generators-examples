import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetCapacityReservationHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCapacityReservation',
  postXAmzTargetAmazonAthenaGetCapacityReservationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
