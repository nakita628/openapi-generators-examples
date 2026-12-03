import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3CreateParameterGroupHandler } from '../routes'

export const xAmzTargetAmazonDaxv3CreateParameterGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
  postXAmzTargetAmazonDAXV3CreateParameterGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
