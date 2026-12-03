import { Hono } from 'hono'
import { postXAmzTargetQLDBSessionSendCommandHandler } from '../routes'

export const xAmzTargetQldbSessionSendCommandHandler = new Hono().post(
  '/#X-Amz-Target=QLDBSession.SendCommand',
  postXAmzTargetQLDBSessionSendCommandHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
