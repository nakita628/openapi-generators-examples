import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  CreateVpcConnectorRequestSchema,
  CreateVpcConnectorResponseSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  StringListSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
  VpcConnectorSchema,
  VpcConnectorNameSchema,
  VpcConnectorStatusSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerCreatevpcconnectorModel } from './model'

export const xAmzTargetApprunnerCreatevpcconnector = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    CreateVpcConnectorRequest: CreateVpcConnectorRequestSchema,
    CreateVpcConnectorResponse: CreateVpcConnectorResponseSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    VpcConnector: VpcConnectorSchema,
    VpcConnectorName: VpcConnectorNameSchema,
    VpcConnectorStatus: VpcConnectorStatusSchema,
  })
  .post('/#X-Amz-Target=AppRunner.CreateVpcConnector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerCreatevpcconnectorModel.CreateVpcConnectorHeaders,
    body: 'CreateVpcConnectorRequest',
    response: {
      200: 'CreateVpcConnectorResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'Create an App Runner VPC connector resource. App Runner requires this resource when you want to associate your App Runner service to a custom Amazon Virtual Private Cloud (Amazon VPC).',
      operationId: 'CreateVpcConnector',
    },
  })
