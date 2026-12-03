import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaCreateNamedQueryHandler } from '../routes'

export const xAmzTargetAmazonAthenaCreateNamedQueryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreateNamedQuery',
  postXAmzTargetAmazonAthenaCreateNamedQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
