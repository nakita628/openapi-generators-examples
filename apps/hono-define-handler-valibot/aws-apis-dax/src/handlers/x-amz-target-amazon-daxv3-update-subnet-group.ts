import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3UpdateSubnetGroupHandler } from '../routes'

export const xAmzTargetAmazonDaxv3UpdateSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
  postXAmzTargetAmazonDAXV3UpdateSubnetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
