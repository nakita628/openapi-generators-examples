import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DescribeDirectConnectGatewayAttachmentsResultSchema,
  DescribeDirectConnectGatewayAttachmentsRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments',
    describeRoute({
      operationId: 'DescribeDirectConnectGatewayAttachments',
      description:
        'Lists the attachments between your Direct Connect gateways and virtual interfaces. You must specify a Direct Connect gateway, a virtual interface, or both. If you specify a Direct Connect gateway, the response contains all virtual interfaces attached to the Direct Connect gateway. If you specify a virtual interface, the response contains all Direct Connect gateways attached to the virtual interface. If you specify both, the response contains the attachment between the Direct Connect gateway and the virtual interface.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeDirectConnectGatewayAttachmentsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DirectConnectServerException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DirectConnectServerExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DirectConnectClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DirectConnectClientExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal('OvertureService.DescribeDirectConnectGatewayAttachments'),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DescribeDirectConnectGatewayAttachmentsRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
