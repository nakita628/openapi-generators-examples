import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaCreateWorkGroupHandler } from '../routes'

export const xAmzTargetAmazonAthenaCreateWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreateWorkGroup',
  postXAmzTargetAmazonAthenaCreateWorkGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
