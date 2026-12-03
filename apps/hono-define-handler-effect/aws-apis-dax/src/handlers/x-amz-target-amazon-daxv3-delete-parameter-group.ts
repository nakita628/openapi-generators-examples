import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DeleteParameterGroupHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DeleteParameterGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
  postXAmzTargetAmazonDAXV3DeleteParameterGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
