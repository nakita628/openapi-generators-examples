import { Elysia } from 'elysia'
import {
  ConnectorIdSchema,
  DisassociateConnectorRequestSchema,
  DisassociateConnectorResponseSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024DisassociateconnectorModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Disassociateconnector = new Elysia()
  .model({
    ConnectorId: ConnectorIdSchema,
    DisassociateConnectorRequest: DisassociateConnectorRequestSchema,
    DisassociateConnectorResponse: DisassociateConnectorResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024DisassociateconnectorModel.DisassociateConnectorHeaders,
      body: 'DisassociateConnectorRequest',
      response: {
        200: 'DisassociateConnectorResponse',
        480: 'MissingRequiredParameterException',
        481: 'UnauthorizedOperationException',
        482: 'OperationNotPermittedException',
        483: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          '<p>Disassociates the specified connector from Server Migration Service.</p> <p>After you disassociate a connector, it is no longer available to support replication jobs.</p>',
        operationId: 'DisassociateConnector',
      },
    },
  )
