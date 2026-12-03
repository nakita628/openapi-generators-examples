import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  CreateDirectConnectGatewayAssociationProposalResultSchema,
  CreateDirectConnectGatewayAssociationProposalRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal',
    describeRoute({
      operationId: 'CreateDirectConnectGatewayAssociationProposal',
      description:
        '<p>Creates a proposal to associate the specified virtual private gateway or transit gateway with the specified Direct Connect gateway.</p> <p>You can associate a Direct Connect gateway and virtual private gateway or transit gateway that is owned by any Amazon Web Services account. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CreateDirectConnectGatewayAssociationProposalResultSchema,
                ),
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
          'x-amz-target': Schema.Literal(
            'OvertureService.CreateDirectConnectGatewayAssociationProposal',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(CreateDirectConnectGatewayAssociationProposalRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
