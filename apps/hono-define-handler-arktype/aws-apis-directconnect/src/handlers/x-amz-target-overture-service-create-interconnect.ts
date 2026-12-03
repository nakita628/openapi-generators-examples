import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreateInterconnectHandler } from '../routes'

export const xAmzTargetOvertureServiceCreateInterconnectHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreateInterconnect',
  postXAmzTargetOvertureServiceCreateInterconnectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
