import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDeleteLagHandler } from '../routes'

export const xAmzTargetOvertureServiceDeleteLagHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteLag',
  postXAmzTargetOvertureServiceDeleteLagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
