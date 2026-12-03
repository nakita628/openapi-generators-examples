import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDeleteInterconnectHandler } from '../routes'

export const xAmzTargetOvertureServiceDeleteInterconnectHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteInterconnect',
  postXAmzTargetOvertureServiceDeleteInterconnectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
