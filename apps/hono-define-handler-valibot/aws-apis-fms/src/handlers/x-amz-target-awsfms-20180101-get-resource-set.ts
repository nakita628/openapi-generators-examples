import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetResourceSetHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetResourceSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetResourceSet',
  postXAmzTargetAWSFMS20180101GetResourceSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
