import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListApplicationDPUSizesHandler } from '../routes'

export const xAmzTargetAmazonAthenaListApplicationDpuSizesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
  postXAmzTargetAmazonAthenaListApplicationDPUSizesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
