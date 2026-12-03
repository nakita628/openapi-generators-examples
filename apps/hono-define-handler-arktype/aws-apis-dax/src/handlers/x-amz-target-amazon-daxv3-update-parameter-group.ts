import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3UpdateParameterGroupHandler } from '../routes'

export const xAmzTargetAmazonDaxv3UpdateParameterGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup',
  postXAmzTargetAmazonDAXV3UpdateParameterGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
