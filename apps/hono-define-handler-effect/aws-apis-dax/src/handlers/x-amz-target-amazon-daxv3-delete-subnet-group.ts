import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DeleteSubnetGroupHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DeleteSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
  postXAmzTargetAmazonDAXV3DeleteSubnetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
