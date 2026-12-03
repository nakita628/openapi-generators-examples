import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListProtocolsListsHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListProtocolsListsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists',
  postXAmzTargetAWSFMS20180101ListProtocolsListsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
