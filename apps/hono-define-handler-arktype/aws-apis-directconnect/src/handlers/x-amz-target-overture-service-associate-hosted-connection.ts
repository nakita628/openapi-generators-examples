import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAssociateHostedConnectionHandler } from '../routes'

export const xAmzTargetOvertureServiceAssociateHostedConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AssociateHostedConnection',
  postXAmzTargetOvertureServiceAssociateHostedConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
