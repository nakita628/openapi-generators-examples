import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDeleteConnectionHandler } from '../routes'

export const xAmzTargetOvertureServiceDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteConnection',
  postXAmzTargetOvertureServiceDeleteConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
