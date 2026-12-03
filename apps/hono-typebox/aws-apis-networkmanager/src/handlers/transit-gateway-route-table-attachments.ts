import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const transitGatewayRouteTableAttachmentsHandler = new Hono()
  .post(
    '/transit-gateway-route-table-attachments',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PeeringId: Type.String({
          pattern: '^peering-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the peer for the ',
        }),
        TransitGatewayRouteTableArn: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 500,
          description:
            'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
        }),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'The list of key-value tags associated with the request.',
          }),
        ),
        ClientToken: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description: 'The client token associated with the request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transit-gateway-route-table-attachments/:attachmentId',
    tbValidator(
      'param',
      Type.Object({
        attachmentId: Type.String({
          pattern: '^attachment-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
