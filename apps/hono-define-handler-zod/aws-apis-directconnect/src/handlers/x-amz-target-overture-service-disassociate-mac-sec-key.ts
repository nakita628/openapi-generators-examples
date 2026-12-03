import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDisassociateMacSecKeyHandler } from '../routes'

export const xAmzTargetOvertureServiceDisassociateMacSecKeyHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DisassociateMacSecKey',
  postXAmzTargetOvertureServiceDisassociateMacSecKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
