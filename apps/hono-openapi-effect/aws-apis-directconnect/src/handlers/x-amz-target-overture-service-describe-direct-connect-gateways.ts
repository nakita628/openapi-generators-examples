import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DescribeDirectConnectGatewaysResultSchema,
  DescribeDirectConnectGatewaysRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeDirectConnectGateways',
  describeRoute({
    operationId: 'DescribeDirectConnectGateways',
    description:
      'Lists all your Direct Connect gateways or only the specified Direct Connect gateway. Deleted Direct Connect gateways are not returned.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeDirectConnectGatewaysResultSchema)),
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
        'x-amz-target': Schema.Literal('OvertureService.DescribeDirectConnectGateways'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeDirectConnectGatewaysRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
