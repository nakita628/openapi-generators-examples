import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaDeleteCapacityReservationHandler } from '../routes'

export const xAmzTargetAmazonAthenaDeleteCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteCapacityReservation',
  postXAmzTargetAmazonAthenaDeleteCapacityReservationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
