import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DeleteDirectConnectGatewayResultSchema,
  DeleteDirectConnectGatewayRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDeleteDirectConnectGatewayHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteDirectConnectGateway',
  describeRoute({
    operationId: 'DeleteDirectConnectGateway',
    description:
      'Deletes the specified Direct Connect gateway. You must first delete all virtual interfaces that are attached to the Direct Connect gateway and disassociate all virtual private gateways associated with the Direct Connect gateway.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteDirectConnectGatewayResultSchema)),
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
        'x-amz-target': Schema.Literal('OvertureService.DeleteDirectConnectGateway'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteDirectConnectGatewayRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
