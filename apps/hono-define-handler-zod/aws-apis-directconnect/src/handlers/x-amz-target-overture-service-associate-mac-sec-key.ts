import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAssociateMacSecKeyHandler } from '../routes'

export const xAmzTargetOvertureServiceAssociateMacSecKeyHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AssociateMacSecKey',
  postXAmzTargetOvertureServiceAssociateMacSecKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
