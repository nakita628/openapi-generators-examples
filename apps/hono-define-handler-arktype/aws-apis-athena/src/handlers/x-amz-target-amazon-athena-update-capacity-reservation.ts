import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaUpdateCapacityReservationHandler } from '../routes'

export const xAmzTargetAmazonAthenaUpdateCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
  postXAmzTargetAmazonAthenaUpdateCapacityReservationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
