import { Hono } from 'hono'
import { postXAmzTargetMacieServiceDisassociateMemberAccountHandler } from '../routes'

export const xAmzTargetMacieServiceDisassociateMemberAccountHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.DisassociateMemberAccount',
  postXAmzTargetMacieServiceDisassociateMemberAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
