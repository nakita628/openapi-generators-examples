import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  DeleteVpcConnectorRequestSchema,
  DeleteVpcConnectorResponseSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringListSchema,
  TimestampSchema,
  VpcConnectorSchema,
  VpcConnectorNameSchema,
  VpcConnectorStatusSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDeletevpcconnectorModel } from './model'

export const xAmzTargetApprunnerDeletevpcconnector = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    DeleteVpcConnectorRequest: DeleteVpcConnectorRequestSchema,
    DeleteVpcConnectorResponse: DeleteVpcConnectorResponseSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Timestamp: TimestampSchema,
    VpcConnector: VpcConnectorSchema,
    VpcConnectorName: VpcConnectorNameSchema,
    VpcConnectorStatus: VpcConnectorStatusSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DeleteVpcConnector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerDeletevpcconnectorModel.DeleteVpcConnectorHeaders,
    body: 'DeleteVpcConnectorRequest',
    response: {
      200: 'DeleteVpcConnectorResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Delete an App Runner VPC connector resource. You can't delete a connector that's used by one or more App Runner services.",
      operationId: 'DeleteVpcConnector',
    },
  })
