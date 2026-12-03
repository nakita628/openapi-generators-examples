import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListCalculationExecutionsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListCalculationExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
  postXAmzTargetAmazonAthenaListCalculationExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
