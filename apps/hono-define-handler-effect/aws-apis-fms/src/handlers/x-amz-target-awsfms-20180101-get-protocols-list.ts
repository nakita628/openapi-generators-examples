import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetProtocolsListHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetProtocolsListHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetProtocolsList',
  postXAmzTargetAWSFMS20180101GetProtocolsListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
