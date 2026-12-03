import { Hono } from 'hono'
import { postXAmzTargetMacieServiceListMemberAccountsHandler } from '../routes'

export const xAmzTargetMacieServiceListMemberAccountsHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.ListMemberAccounts',
  postXAmzTargetMacieServiceListMemberAccountsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
