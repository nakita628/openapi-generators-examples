import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDisassociateMemberFromGroupHandler } from '../routes'

export const xAmzTargetWorkMailServiceDisassociateMemberFromGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup',
  postXAmzTargetWorkMailServiceDisassociateMemberFromGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
