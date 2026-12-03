import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreateLagHandler } from '../routes'

export const xAmzTargetOvertureServiceCreateLagHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreateLag',
  postXAmzTargetOvertureServiceCreateLagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
