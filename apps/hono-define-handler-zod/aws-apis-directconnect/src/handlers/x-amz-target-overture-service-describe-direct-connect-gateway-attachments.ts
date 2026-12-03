import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments',
    postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
