import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceStartBgpFailoverTestHandler } from '../routes'

export const xAmzTargetOvertureServiceStartBgpFailoverTestHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.StartBgpFailoverTest',
  postXAmzTargetOvertureServiceStartBgpFailoverTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
