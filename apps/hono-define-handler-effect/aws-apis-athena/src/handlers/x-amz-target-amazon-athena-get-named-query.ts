import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetNamedQueryHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetNamedQueryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetNamedQuery',
  postXAmzTargetAmazonAthenaGetNamedQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
