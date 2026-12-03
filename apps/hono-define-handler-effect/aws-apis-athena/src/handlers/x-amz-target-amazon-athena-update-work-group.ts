import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaUpdateWorkGroupHandler } from '../routes'

export const xAmzTargetAmazonAthenaUpdateWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateWorkGroup',
  postXAmzTargetAmazonAthenaUpdateWorkGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
