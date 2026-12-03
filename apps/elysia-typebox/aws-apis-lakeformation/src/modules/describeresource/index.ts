import { Elysia } from 'elysia'
import {
  DescribeResourceResponseSchema,
  EntityNotFoundExceptionSchema,
  IAMRoleArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LastModifiedTimestampSchema,
  NullableBooleanSchema,
  OperationTimeoutExceptionSchema,
  ResourceArnStringSchema,
  ResourceInfoSchema,
} from '../../components/schemas'
import { DescriberesourceModel } from './model'

export const describeresource = new Elysia()
  .model({
    DescribeResourceResponse: DescribeResourceResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IAMRoleArn: IAMRoleArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LastModifiedTimestamp: LastModifiedTimestampSchema,
    NullableBoolean: NullableBooleanSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceArnString: ResourceArnStringSchema,
    ResourceInfo: ResourceInfoSchema,
  })
  .post('/DescribeResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescriberesourceModel.DescribeResourceHeaders,
    body: DescriberesourceModel.DescribeResourceBody,
    response: {
      200: 'DescribeResourceResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the current data access role for the given resource registered in Lake Formation.',
      operationId: 'DescribeResource',
    },
  })
