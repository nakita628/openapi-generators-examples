import { Hono } from 'hono'
import { postXAmzTargetMacieServiceAssociateMemberAccountHandler } from '../routes'

export const xAmzTargetMacieServiceAssociateMemberAccountHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.AssociateMemberAccount',
  postXAmzTargetMacieServiceAssociateMemberAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
