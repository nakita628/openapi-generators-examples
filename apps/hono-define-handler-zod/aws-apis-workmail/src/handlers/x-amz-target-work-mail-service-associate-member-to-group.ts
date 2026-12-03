import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceAssociateMemberToGroupHandler } from '../routes'

export const xAmzTargetWorkMailServiceAssociateMemberToGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.AssociateMemberToGroup',
  postXAmzTargetWorkMailServiceAssociateMemberToGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
