import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListResourceSetResourcesHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListResourceSetResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources',
  postXAmzTargetAWSFMS20180101ListResourceSetResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
