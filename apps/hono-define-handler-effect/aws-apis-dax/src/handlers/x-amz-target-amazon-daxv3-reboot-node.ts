import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3RebootNodeHandler } from '../routes'

export const xAmzTargetAmazonDaxv3RebootNodeHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.RebootNode',
  postXAmzTargetAmazonDAXV3RebootNodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
