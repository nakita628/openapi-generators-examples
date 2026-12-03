import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DisassociateConnectorResponseSchema,
  DisassociateConnectorRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024DisassociateConnectorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
    describeRoute({
      operationId: 'DisassociateConnector',
      description:
        '<p>Disassociates the specified connector from Server Migration Service.</p> <p>After you disassociate a connector, it is no longer available to support replication jobs.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisassociateConnectorResponseSchema)),
            },
          },
        },
        '480': {
          description: 'MissingRequiredParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
            'AWSServerMigrationService_V2016_10_24.DisassociateConnector',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisassociateConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
