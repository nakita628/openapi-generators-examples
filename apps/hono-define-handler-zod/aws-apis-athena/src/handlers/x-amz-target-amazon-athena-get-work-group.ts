import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetWorkGroupHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetWorkGroup',
  postXAmzTargetAmazonAthenaGetWorkGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
