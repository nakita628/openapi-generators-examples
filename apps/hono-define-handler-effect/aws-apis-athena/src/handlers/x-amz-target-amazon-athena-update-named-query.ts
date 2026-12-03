import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaUpdateNamedQueryHandler } from '../routes'

export const xAmzTargetAmazonAthenaUpdateNamedQueryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateNamedQuery',
  postXAmzTargetAmazonAthenaUpdateNamedQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
