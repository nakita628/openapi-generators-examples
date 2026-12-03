import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  ConnectionSchema,
  ConnectionNameSchema,
  ConnectionStatusSchema,
  DeleteConnectionRequestSchema,
  DeleteConnectionResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ProviderTypeSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDeleteconnectionModel } from './model'

export const xAmzTargetApprunnerDeleteconnection = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    Connection: ConnectionSchema,
    ConnectionName: ConnectionNameSchema,
    ConnectionStatus: ConnectionStatusSchema,
    DeleteConnectionRequest: DeleteConnectionRequestSchema,
    DeleteConnectionResponse: DeleteConnectionResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ProviderType: ProviderTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DeleteConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerDeleteconnectionModel.DeleteConnectionHeaders,
    body: 'DeleteConnectionRequest',
    response: {
      200: 'DeleteConnectionResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'Delete an App Runner connection. You must first ensure that there are no running App Runner services that use this connection. If there are any, the <code>DeleteConnection</code> action fails.',
      operationId: 'DeleteConnection',
    },
  })
