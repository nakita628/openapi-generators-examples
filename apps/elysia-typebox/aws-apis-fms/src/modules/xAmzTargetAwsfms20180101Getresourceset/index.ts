import { Elysia } from 'elysia'
import {
  Base62IdSchema,
  DescriptionSchema,
  GetResourceSetRequestSchema,
  GetResourceSetResponseSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  NameSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ResourceSetSchema,
  ResourceSetStatusSchema,
  ResourceTypeSchema,
  ResourceTypeListSchema,
  TimeStampSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetresourcesetModel } from './model'

export const xAmzTargetAwsfms20180101Getresourceset = new Elysia()
  .model({
    Base62Id: Base62IdSchema,
    Description: DescriptionSchema,
    GetResourceSetRequest: GetResourceSetRequestSchema,
    GetResourceSetResponse: GetResourceSetResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    Name: NameSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceSet: ResourceSetSchema,
    ResourceSetStatus: ResourceSetStatusSchema,
    ResourceType: ResourceTypeSchema,
    ResourceTypeList: ResourceTypeListSchema,
    TimeStamp: TimeStampSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.GetResourceSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101GetresourcesetModel.GetResourceSetHeaders,
    body: 'GetResourceSetRequest',
    response: {
      200: 'GetResourceSetResponse',
      480: 'InvalidOperationException',
      481: 'InvalidInputException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Gets information about a specific resource set.',
      operationId: 'GetResourceSet',
    },
  })
