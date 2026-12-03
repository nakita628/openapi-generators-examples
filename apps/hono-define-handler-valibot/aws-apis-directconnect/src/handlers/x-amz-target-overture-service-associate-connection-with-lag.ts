import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAssociateConnectionWithLagHandler } from '../routes'

export const xAmzTargetOvertureServiceAssociateConnectionWithLagHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AssociateConnectionWithLag',
  postXAmzTargetOvertureServiceAssociateConnectionWithLagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
