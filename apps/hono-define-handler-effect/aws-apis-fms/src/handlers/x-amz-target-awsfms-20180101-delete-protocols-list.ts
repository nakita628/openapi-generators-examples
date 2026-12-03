import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101DeleteProtocolsListHandler } from '../routes'

export const xAmzTargetAwsfms20180101DeleteProtocolsListHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList',
  postXAmzTargetAWSFMS20180101DeleteProtocolsListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
