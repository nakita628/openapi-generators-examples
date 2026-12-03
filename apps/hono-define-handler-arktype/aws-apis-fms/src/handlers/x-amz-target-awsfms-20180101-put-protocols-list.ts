import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101PutProtocolsListHandler } from '../routes'

export const xAmzTargetAwsfms20180101PutProtocolsListHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.PutProtocolsList',
  postXAmzTargetAWSFMS20180101PutProtocolsListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
