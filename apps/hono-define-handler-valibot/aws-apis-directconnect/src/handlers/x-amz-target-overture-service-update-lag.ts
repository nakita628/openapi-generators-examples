import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceUpdateLagHandler } from '../routes'

export const xAmzTargetOvertureServiceUpdateLagHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.UpdateLag',
  postXAmzTargetOvertureServiceUpdateLagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
