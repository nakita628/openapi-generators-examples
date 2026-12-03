import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListMemberAccountsHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListMemberAccountsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts',
  postXAmzTargetAWSFMS20180101ListMemberAccountsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
