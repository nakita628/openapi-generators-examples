import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101DeleteResourceSetHandler } from '../routes'

export const xAmzTargetAwsfms20180101DeleteResourceSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet',
  postXAmzTargetAWSFMS20180101DeleteResourceSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
