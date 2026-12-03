import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3CreateSubnetGroupHandler } from '../routes'

export const xAmzTargetAmazonDaxv3CreateSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
  postXAmzTargetAmazonDAXV3CreateSubnetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
