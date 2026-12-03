import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101PutResourceSetHandler } from '../routes'

export const xAmzTargetAwsfms20180101PutResourceSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.PutResourceSet',
  postXAmzTargetAWSFMS20180101PutResourceSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
