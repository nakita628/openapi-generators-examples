import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceStopBgpFailoverTestHandler } from '../routes'

export const xAmzTargetOvertureServiceStopBgpFailoverTestHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.StopBgpFailoverTest',
  postXAmzTargetOvertureServiceStopBgpFailoverTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
