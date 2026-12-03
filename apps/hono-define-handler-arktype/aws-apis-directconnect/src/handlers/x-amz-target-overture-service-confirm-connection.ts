import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceConfirmConnectionHandler } from '../routes'

export const xAmzTargetOvertureServiceConfirmConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmConnection',
  postXAmzTargetOvertureServiceConfirmConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
