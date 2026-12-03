import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListCapacityReservationsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListCapacityReservationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
  postXAmzTargetAmazonAthenaListCapacityReservationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
