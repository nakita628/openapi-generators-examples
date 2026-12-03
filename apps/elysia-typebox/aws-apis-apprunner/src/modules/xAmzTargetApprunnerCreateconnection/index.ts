import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  ConnectionSchema,
  ConnectionNameSchema,
  ConnectionStatusSchema,
  CreateConnectionRequestSchema,
  CreateConnectionResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ProviderTypeSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerCreateconnectionModel } from './model'

export const xAmzTargetApprunnerCreateconnection = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    Connection: ConnectionSchema,
    ConnectionName: ConnectionNameSchema,
    ConnectionStatus: ConnectionStatusSchema,
    CreateConnectionRequest: CreateConnectionRequestSchema,
    CreateConnectionResponse: CreateConnectionResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ProviderType: ProviderTypeSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AppRunner.CreateConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerCreateconnectionModel.CreateConnectionHeaders,
    body: 'CreateConnectionRequest',
    response: {
      200: 'CreateConnectionResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Create an App Runner connection resource. App Runner requires a connection resource when you create App Runner services that access private repositories from certain third-party providers. You can share a connection across multiple services.</p> <p>A connection resource is needed to access GitHub repositories. GitHub requires a user interface approval process through the App Runner console before you can use the connection.</p>',
      operationId: 'CreateConnection',
    },
  })
