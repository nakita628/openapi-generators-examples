import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DeleteDirectConnectGatewayAssociationResultSchema,
  DeleteDirectConnectGatewayAssociationRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation',
    describeRoute({
      operationId: 'DeleteDirectConnectGatewayAssociation',
      description:
        '<p>Deletes the association between the specified Direct Connect gateway and virtual private gateway.</p> <p>We recommend that you specify the <code>associationID</code> to delete the association. Alternatively, if you own virtual gateway and a Direct Connect gateway association, you can specify the <code>virtualGatewayId</code> and <code>directConnectGatewayId</code> to delete an association.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteDirectConnectGatewayAssociationResultSchema),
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
          'x-amz-target': Schema.Literal('OvertureService.DeleteDirectConnectGatewayAssociation'),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DeleteDirectConnectGatewayAssociationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
