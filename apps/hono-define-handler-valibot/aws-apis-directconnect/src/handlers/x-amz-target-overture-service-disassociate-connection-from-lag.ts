import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDisassociateConnectionFromLagHandler } from '../routes'

export const xAmzTargetOvertureServiceDisassociateConnectionFromLagHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DisassociateConnectionFromLag',
  postXAmzTargetOvertureServiceDisassociateConnectionFromLagHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
