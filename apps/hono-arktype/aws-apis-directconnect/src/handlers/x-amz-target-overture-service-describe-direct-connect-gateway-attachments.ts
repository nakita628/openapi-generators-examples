import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDirectConnectGatewayAttachmentsRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'OvertureService.DescribeDirectConnectGatewayAttachments'",
      }),
    ),
    sValidator('json', DescribeDirectConnectGatewayAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
