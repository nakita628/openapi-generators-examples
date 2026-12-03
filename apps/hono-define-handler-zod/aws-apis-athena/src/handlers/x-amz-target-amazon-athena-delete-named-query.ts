import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaDeleteNamedQueryHandler } from '../routes'

export const xAmzTargetAmazonAthenaDeleteNamedQueryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteNamedQuery',
  postXAmzTargetAmazonAthenaDeleteNamedQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
