import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaDeleteWorkGroupHandler } from '../routes'

export const xAmzTargetAmazonAthenaDeleteWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
  postXAmzTargetAmazonAthenaDeleteWorkGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
