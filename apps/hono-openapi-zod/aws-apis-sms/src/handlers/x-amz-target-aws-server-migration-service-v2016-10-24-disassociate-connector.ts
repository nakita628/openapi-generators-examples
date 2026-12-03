import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(DisassociateConnectorResponseSchema) },
          },
        },
        '480': {
          description: 'MissingRequiredParameterException',
          content: {
            'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
          },
        },
        '481': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSServerMigrationService_V2016_10_24.DisassociateConnector'),
      }),
    ),
    validator('json', DisassociateConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
