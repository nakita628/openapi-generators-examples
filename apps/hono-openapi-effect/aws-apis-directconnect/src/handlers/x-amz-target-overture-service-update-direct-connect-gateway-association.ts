import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  UpdateDirectConnectGatewayAssociationResultSchema,
  UpdateDirectConnectGatewayAssociationRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation',
    describeRoute({
      operationId: 'UpdateDirectConnectGatewayAssociation',
      description:
        '<p>Updates the specified attributes of the Direct Connect gateway association.</p> <p>Add or remove prefixes from the association.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateDirectConnectGatewayAssociationResultSchema),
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
          'x-amz-target': Schema.Literal('OvertureService.UpdateDirectConnectGatewayAssociation'),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(UpdateDirectConnectGatewayAssociationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
